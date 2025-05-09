
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { AppShell } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Patient, 
  VitalSigns, 
  Treatment, 
  Medication,
  PatientStatus,
  Investigation
} from "@/types";
import { 
  getPatient, 
  getPatientVitalSigns, 
  getPatientTreatments, 
  getPatientMedications,
  getPatientStatus,
  getPatientInvestigations,
  getPatientBill,
  createAlert
} from "@/services/api";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { format } from "date-fns";
import { useToast } from "@/components/ui/use-toast";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Video, Monitor, ChevronRight } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";

const PatientDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [patient, setPatient] = useState<Patient | null>(null);
  const [vitalSigns, setVitalSigns] = useState<VitalSigns[]>([]);
  const [treatments, setTreatments] = useState<Treatment[]>([]);
  const [medications, setMedications] = useState<Medication[]>([]);
  const [patientStatus, setPatientStatus] = useState<PatientStatus[]>([]);
  const [investigations, setInvestigations] = useState<Investigation[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();
  const isMobile = useIsMobile();

  useEffect(() => {
    const fetchPatientData = async () => {
      if (!id) return;
      
      setLoading(true);
      try {
        const patientData = await getPatient(id);
        setPatient(patientData);
        
        // Fetch additional patient data in parallel
        const [vitalSignsData, treatmentsData, medicationsData, statusData, investigationsData] = await Promise.all([
          getPatientVitalSigns(id),
          getPatientTreatments(id),
          getPatientMedications(id),
          getPatientStatus(id),
          getPatientInvestigations(id)
        ]);
        
        setVitalSigns(vitalSignsData);
        setTreatments(treatmentsData);
        setMedications(medicationsData);
        setPatientStatus(statusData);
        setInvestigations(investigationsData);
      } catch (error) {
        console.error("Error fetching patient data:", error);
        toast({
          title: "Error",
          description: "Failed to load patient data. Please try again.",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };
    
    fetchPatientData();
  }, [id, toast]);
  
  const handleEmergencyAlert = async () => {
    if (!patient) return;
    
    try {
      await createAlert({
        patientId: patient.id,
        timestamp: new Date().toISOString(),
        message: `Emergency alert for patient ${patient.name}`,
        type: 'emergency',
        status: 'active'
      });
      
      toast({
        title: "Emergency Alert Sent",
        description: "Medical team has been notified.",
        variant: "destructive",
      });
    } catch (error) {
      console.error("Error creating alert:", error);
      toast({
        title: "Error",
        description: "Failed to send emergency alert. Please try again or use emergency call button.",
        variant: "destructive",
      });
    }
  };
  
  if (loading) {
    return (
      <AppShell>
        <div className="flex justify-center items-center min-h-[50vh]">
          <div className="h-12 w-12 border-4 border-t-primary border-r-transparent border-b-primary border-l-transparent rounded-full animate-spin"></div>
        </div>
      </AppShell>
    );
  }
  
  if (!patient) {
    return (
      <AppShell>
        <div className="text-center py-8">
          <h2 className="text-2xl font-semibold mb-2">Patient Not Found</h2>
          <p className="text-muted-foreground mb-4">The patient you're looking for doesn't exist or you don't have access.</p>
          <Button asChild>
            <Link to="/nurse/patients">Return to Patient List</Link>
          </Button>
        </div>
      </AppShell>
    );
  }
  
  // Format vital signs data for chart
  const chartData = vitalSigns.map(v => ({
    time: format(new Date(v.timestamp), 'HH:mm'),
    temperature: v.temperature,
    heartRate: v.heartRate,
    bloodPressureSystolic: v.bloodPressureSystolic,
    bloodPressureDiastolic: v.bloodPressureDiastolic,
    oxygenSaturation: v.oxygenSaturation
  }));
  
  return (
    <AppShell>
      <div className="space-y-4 sm:space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold mb-1">{patient.name}</h1>
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-sm text-muted-foreground">
                {patient.age} yrs • {patient.gender} • Room {patient.roomNumber || "N/A"}
              </p>
              {patient.isActive && (
                <Badge variant="default" className="bg-green-500 hover:bg-green-600">Active</Badge>
              )}
            </div>
          </div>
          <div className="flex flex-wrap gap-2 mt-2 sm:mt-0">
            <Button variant="outline" size="sm" asChild className="text-xs sm:text-sm">
              <Link to={`/nurse/patients/${patient.id}/update`}>Update Patient</Link>
            </Button>
            <Button variant="outline" size="sm" asChild className="text-xs sm:text-sm">
              <Link to={`/nurse/patients/${patient.id}/bill`}>Manage Bill</Link>
            </Button>
            <Button variant="outline" size="sm" className="flex items-center gap-1 text-xs sm:text-sm" asChild>
              <Link to={`/video-call/${patient.id}`}>
                <Video className="h-3 w-3 sm:h-4 sm:w-4" />
                <span>Call Kin</span>
              </Link>
            </Button>
            <Button variant="destructive" size="sm" onClick={handleEmergencyAlert} className="text-xs sm:text-sm">
              Emergency Alert
            </Button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 sm:gap-6">
          <Card className="lg:col-span-1">
            <CardHeader className="p-3 sm:p-4">
              <CardTitle className="text-lg">Patient Info</CardTitle>
            </CardHeader>
            <CardContent className="p-3 sm:p-4 space-y-3 sm:space-y-4">
              <div>
                <h3 className="font-semibold text-sm mb-1">Diagnosis</h3>
                <p className="text-sm">{patient.diagnosis || "Not specified"}</p>
              </div>
              <div>
                <h3 className="font-semibold text-sm mb-1">Admission</h3>
                <p className="text-sm">{format(new Date(patient.admissionDate), 'MMM d, yyyy')}</p>
              </div>
              <div>
                <h3 className="font-semibold text-sm mb-1">Doctor</h3>
                <p className="text-sm">{patient.doctor?.name || "Not assigned"}</p>
                {patient.doctor?.specialization && (
                  <p className="text-xs text-muted-foreground">{patient.doctor.specialization}</p>
                )}
              </div>
              <Separator />
              <div>
                <h3 className="font-semibold text-sm mb-1">Next of Kin</h3>
                {patient.nextOfKin ? (
                  <>
                    <p className="text-sm">{patient.nextOfKin.name}</p>
                    <p className="text-xs text-muted-foreground">{patient.nextOfKin.relationship}</p>
                    <p className="text-xs">{patient.nextOfKin.phone}</p>
                  </>
                ) : (
                  <p className="text-sm text-muted-foreground">No next of kin registered</p>
                )}
              </div>
            </CardContent>
          </Card>
          
          <div className="lg:col-span-3 space-y-4">
            <Tabs defaultValue="vitals" className="w-full overflow-x-auto">
              <TabsList className="mb-4 flex w-full overflow-x-auto whitespace-nowrap">
                <TabsTrigger value="vitals" className="text-xs sm:text-sm">Vitals</TabsTrigger>
                <TabsTrigger value="treatments" className="text-xs sm:text-sm">Treatments</TabsTrigger>
                <TabsTrigger value="medications" className="text-xs sm:text-sm">Medications</TabsTrigger>
                <TabsTrigger value="status" className="text-xs sm:text-sm">Status</TabsTrigger>
                <TabsTrigger value="investigations" className="text-xs sm:text-sm">Tests</TabsTrigger>
              </TabsList>
              
              <TabsContent value="vitals">
                <Card>
                  <CardHeader className="p-3 sm:p-4">
                    <CardTitle className="text-lg">Vital Signs</CardTitle>
                    <CardDescription>Recent measurements</CardDescription>
                  </CardHeader>
                  <CardContent className="p-3 sm:p-4 space-y-4">
                    {!isMobile && (
                      <div className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="time" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Line type="monotone" dataKey="temperature" stroke="#ff6b6b" name="Temp (°C)" />
                            <Line type="monotone" dataKey="heartRate" stroke="#4285F4" name="Heart Rate" />
                            <Line type="monotone" dataKey="bloodPressureSystolic" stroke="#1A73E8" name="BP Systolic" />
                            <Line type="monotone" dataKey="bloodPressureDiastolic" stroke="#33C3F0" name="BP Diastolic" />
                            <Line type="monotone" dataKey="oxygenSaturation" stroke="#82ca9d" name="O2 Sat (%)" />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                    )}
                    
                    {isMobile && (
                      <div className="flex items-center justify-center p-4 bg-muted/50 rounded-lg mb-2">
                        <div className="flex flex-col items-center text-center">
                          <Monitor className="h-10 w-10 text-muted-foreground mb-2" />
                          <p className="text-sm text-muted-foreground">Charts are available on larger screens</p>
                        </div>
                      </div>
                    )}
                    
                    <Separator />
                    
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead className="w-[100px]">Time</TableHead>
                            <TableHead>Temp</TableHead>
                            <TableHead>BP</TableHead>
                            <TableHead>HR</TableHead>
                            {!isMobile && <TableHead>O₂</TableHead>}
                            {!isMobile && <TableHead>Pain</TableHead>}
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {vitalSigns.length === 0 ? (
                            <TableRow>
                              <TableCell colSpan={isMobile ? 4 : 6} className="text-center">No vitals recorded</TableCell>
                            </TableRow>
                          ) : (
                            vitalSigns.map(vital => (
                              <TableRow key={vital.id}>
                                <TableCell className="text-xs">{format(new Date(vital.timestamp), 'HH:mm')}</TableCell>
                                <TableCell className="text-xs">{vital.temperature}</TableCell>
                                <TableCell className="text-xs">{vital.bloodPressureSystolic}/{vital.bloodPressureDiastolic}</TableCell>
                                <TableCell className="text-xs">{vital.heartRate}</TableCell>
                                {!isMobile && <TableCell className="text-xs">{vital.oxygenSaturation || '-'}</TableCell>}
                                {!isMobile && <TableCell className="text-xs">{vital.painLevel || '-'}</TableCell>}
                              </TableRow>
                            ))
                          )}
                        </TableBody>
                      </Table>
                    </div>
                    
                    <div className="flex justify-end">
                      <Button size="sm" asChild className="text-xs sm:text-sm">
                        <Link to={`/nurse/patients/${patient.id}/vitals/new`}>Add Vitals</Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="treatments">
                <Card>
                  <CardHeader className="p-3 sm:p-4">
                    <CardTitle className="text-lg">Treatments & Procedures</CardTitle>
                    <CardDescription>Medical treatments</CardDescription>
                  </CardHeader>
                  <CardContent className="p-3 sm:p-4 space-y-4">
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead className="w-[100px]">Date</TableHead>
                            <TableHead>Description</TableHead>
                            {!isMobile && <TableHead>By</TableHead>}
                            <TableHead>Status</TableHead>
                            {!isMobile && <TableHead>Results</TableHead>}
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {treatments.length === 0 ? (
                            <TableRow>
                              <TableCell colSpan={isMobile ? 3 : 5} className="text-center">No treatments recorded</TableCell>
                            </TableRow>
                          ) : (
                            treatments.map(treatment => (
                              <TableRow key={treatment.id}>
                                <TableCell className="text-xs">{format(new Date(treatment.timestamp), 'MM/dd')}</TableCell>
                                <TableCell className="text-xs font-medium">{treatment.description}</TableCell>
                                {!isMobile && <TableCell className="text-xs">{treatment.performedBy}</TableCell>}
                                <TableCell>
                                  <Badge 
                                    variant={
                                      treatment.status === 'completed' ? 'default' :
                                      treatment.status === 'in-progress' ? 'secondary' :
                                      treatment.status === 'scheduled' ? 'outline' : 'destructive'
                                    }
                                    className={`text-xs ${
                                      treatment.status === 'completed' ? 'bg-green-500 hover:bg-green-600' :
                                      treatment.status === 'cancelled' ? 'bg-destructive' : ''
                                    }`}
                                  >
                                    {treatment.status}
                                  </Badge>
                                </TableCell>
                                {!isMobile && <TableCell className="text-xs">{treatment.results || '-'}</TableCell>}
                              </TableRow>
                            ))
                          )}
                        </TableBody>
                      </Table>
                    </div>
                    
                    <div className="flex justify-end">
                      <Button size="sm" asChild className="text-xs sm:text-sm">
                        <Link to={`/nurse/patients/${patient.id}/treatment/new`}>Add Treatment</Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="medications">
                <Card>
                  <CardHeader className="p-3 sm:p-4">
                    <CardTitle className="text-lg">Medications</CardTitle>
                    <CardDescription>Current and past medications</CardDescription>
                  </CardHeader>
                  <CardContent className="p-3 sm:p-4 space-y-4">
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Medication</TableHead>
                            <TableHead>Dose</TableHead>
                            {!isMobile && <TableHead>Frequency</TableHead>}
                            {!isMobile && <TableHead>Start</TableHead>}
                            {!isMobile && <TableHead>End</TableHead>}
                            <TableHead>Status</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {medications.length === 0 ? (
                            <TableRow>
                              <TableCell colSpan={isMobile ? 3 : 6} className="text-center">No medications recorded</TableCell>
                            </TableRow>
                          ) : (
                            medications.map(medication => (
                              <TableRow key={medication.id}>
                                <TableCell className="text-xs font-medium">{medication.name}</TableCell>
                                <TableCell className="text-xs">{medication.dosage}</TableCell>
                                {!isMobile && <TableCell className="text-xs">{medication.frequency}</TableCell>}
                                {!isMobile && <TableCell className="text-xs">{format(new Date(medication.startDate), 'MM/dd')}</TableCell>}
                                {!isMobile && <TableCell className="text-xs">
                                  {medication.endDate ? format(new Date(medication.endDate), 'MM/dd') : '-'}
                                </TableCell>}
                                <TableCell>
                                  <Badge 
                                    variant={
                                      medication.status === 'active' ? 'default' :
                                      medication.status === 'completed' ? 'secondary' : 'outline'
                                    }
                                    className={`text-xs ${medication.status === 'active' ? 'bg-green-500 hover:bg-green-600' : ''}`}
                                  >
                                    {medication.status}
                                  </Badge>
                                </TableCell>
                              </TableRow>
                            ))
                          )}
                        </TableBody>
                      </Table>
                    </div>
                    
                    <div className="flex justify-end">
                      <Button size="sm" asChild className="text-xs sm:text-sm">
                        <Link to={`/nurse/patients/${patient.id}/medication/new`}>Add Medication</Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="status">
                <Card>
                  <CardHeader className="p-3 sm:p-4">
                    <CardTitle className="text-lg">Patient Status</CardTitle>
                    <CardDescription>Overall condition updates</CardDescription>
                  </CardHeader>
                  <CardContent className="p-3 sm:p-4 space-y-4">
                    {patientStatus.length === 0 ? (
                      <div className="text-center py-4 text-muted-foreground text-sm">
                        No status updates recorded
                      </div>
                    ) : (
                      patientStatus.map((status, index) => (
                        <div key={status.id} className="border rounded-lg p-3">
                          <div className="flex justify-between items-start">
                            <div>
                              <p className="text-xs text-muted-foreground">
                                {format(new Date(status.timestamp), 'MMM d • HH:mm')}
                              </p>
                            </div>
                          </div>
                          
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-3">
                            <div>
                              <h4 className="text-xs font-medium">Breathing</h4>
                              <p className="text-xs capitalize">{status.breathing}</p>
                            </div>
                            <div>
                              <h4 className="text-xs font-medium">Mobility</h4>
                              <p className="text-xs capitalize">{status.mobility}</p>
                            </div>
                            <div>
                              <h4 className="text-xs font-medium">Eating</h4>
                              <p className="text-xs capitalize">{status.eating}</p>
                            </div>
                            <div>
                              <h4 className="text-xs font-medium">Consciousness</h4>
                              <p className="text-xs capitalize">{status.consciousness}</p>
                            </div>
                          </div>
                          
                          {status.notes && (
                            <div className="mt-3 bg-muted/50 p-2 rounded text-xs">
                              <h4 className="text-xs font-medium mb-1">Notes</h4>
                              <p className="text-xs">{status.notes}</p>
                            </div>
                          )}
                          
                          {index !== patientStatus.length - 1 && <Separator className="mt-3" />}
                        </div>
                      ))
                    )}
                    
                    <div className="flex justify-end">
                      <Button size="sm" asChild className="text-xs sm:text-sm">
                        <Link to={`/nurse/patients/${patient.id}/status/new`}>Update Status</Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="investigations">
                <Card>
                  <CardHeader className="p-3 sm:p-4">
                    <CardTitle className="text-lg">Investigations</CardTitle>
                    <CardDescription>Medical tests and results</CardDescription>
                  </CardHeader>
                  <CardContent className="p-3 sm:p-4 space-y-4">
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Type</TableHead>
                            {!isMobile && <TableHead>Ordered</TableHead>}
                            {!isMobile && <TableHead>Scheduled</TableHead>}
                            <TableHead>Status</TableHead>
                            {!isMobile && <TableHead>Results</TableHead>}
                            <TableHead>Available</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {investigations.length === 0 ? (
                            <TableRow>
                              <TableCell colSpan={isMobile ? 3 : 6} className="text-center">No tests recorded</TableCell>
                            </TableRow>
                          ) : (
                            investigations.map(investigation => (
                              <TableRow key={investigation.id}>
                                <TableCell className="text-xs font-medium capitalize">
                                  {investigation.type.replace('-', ' ')}
                                </TableCell>
                                {!isMobile && <TableCell className="text-xs">
                                  {format(new Date(investigation.orderedDate), 'MM/dd')}
                                </TableCell>}
                                {!isMobile && <TableCell className="text-xs">
                                  {investigation.scheduledDate 
                                    ? format(new Date(investigation.scheduledDate), 'MM/dd')
                                    : '-'
                                  }
                                </TableCell>}
                                <TableCell>
                                  <Badge 
                                    variant={
                                      investigation.status === 'completed' ? 'default' :
                                      investigation.status === 'scheduled' ? 'secondary' :
                                      investigation.status === 'ordered' ? 'outline' : 'destructive'
                                    }
                                    className={`text-xs ${investigation.status === 'completed' ? 'bg-green-500 hover:bg-green-600' : ''}`}
                                  >
                                    {investigation.status}
                                  </Badge>
                                </TableCell>
                                {!isMobile && <TableCell className="text-xs max-w-[150px] truncate">
                                  {investigation.results || '-'}
                                </TableCell>}
                                <TableCell className="text-xs">
                                  {investigation.resultAvailableDate 
                                    ? format(new Date(investigation.resultAvailableDate), 'MM/dd')
                                    : '-'
                                  }
                                </TableCell>
                              </TableRow>
                            ))
                          )}
                        </TableBody>
                      </Table>
                    </div>
                    
                    <div className="flex justify-end">
                      <Button size="sm" asChild className="text-xs sm:text-sm">
                        <Link to={`/nurse/patients/${patient.id}/investigation/new`}>Add Test</Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </AppShell>
  );
};

export default PatientDetail;
