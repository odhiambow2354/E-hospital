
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
import { Video } from "lucide-react";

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
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold mb-1">{patient.name}</h1>
            <div className="flex items-center gap-2">
              <p className="text-muted-foreground">
                {patient.age} years • {patient.gender} • Room {patient.roomNumber || "N/A"}
              </p>
              {patient.isActive && (
                <Badge variant="default" className="bg-green-500 hover:bg-green-600">Active</Badge>
              )}
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" asChild>
              <Link to={`/nurse/patients/${patient.id}/update`}>Update Status</Link>
            </Button>
            <Button variant="outline" className="flex items-center gap-1" asChild>
              <Link to={`/video-call/${patient.id}`}>
                <Video className="h-4 w-4" />
                <span>Call Kin</span>
              </Link>
            </Button>
            <Button variant="destructive" onClick={handleEmergencyAlert}>
              Emergency Alert
            </Button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle>Patient Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold text-sm mb-1">Diagnosis</h3>
                <p>{patient.diagnosis || "Not specified"}</p>
              </div>
              <div>
                <h3 className="font-semibold text-sm mb-1">Admission Date</h3>
                <p>{format(new Date(patient.admissionDate), 'MMMM d, yyyy')}</p>
              </div>
              <div>
                <h3 className="font-semibold text-sm mb-1">Primary Doctor</h3>
                <p>{patient.doctor?.name || "Not assigned"}</p>
                {patient.doctor?.specialization && (
                  <p className="text-sm text-muted-foreground">{patient.doctor.specialization}</p>
                )}
              </div>
              <Separator />
              <div>
                <h3 className="font-semibold text-sm mb-1">Next of Kin</h3>
                {patient.nextOfKin ? (
                  <>
                    <p>{patient.nextOfKin.name}</p>
                    <p className="text-sm text-muted-foreground">{patient.nextOfKin.relationship}</p>
                    <p className="text-sm">{patient.nextOfKin.phone}</p>
                  </>
                ) : (
                  <p className="text-muted-foreground">No next of kin registered</p>
                )}
              </div>
            </CardContent>
          </Card>
          
          <div className="lg:col-span-3 space-y-6">
            <Tabs defaultValue="vitals">
              <TabsList className="mb-4">
                <TabsTrigger value="vitals">Vital Signs</TabsTrigger>
                <TabsTrigger value="treatments">Treatments</TabsTrigger>
                <TabsTrigger value="medications">Medications</TabsTrigger>
                <TabsTrigger value="status">Status</TabsTrigger>
                <TabsTrigger value="investigations">Investigations</TabsTrigger>
              </TabsList>
              
              <TabsContent value="vitals">
                <Card>
                  <CardHeader>
                    <CardTitle>Vital Signs</CardTitle>
                    <CardDescription>Recent vital measurements for the patient</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="h-[300px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={chartData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="time" />
                          <YAxis />
                          <Tooltip />
                          <Legend />
                          <Line type="monotone" dataKey="temperature" stroke="#ff6b6b" name="Temperature (°C)" />
                          <Line type="monotone" dataKey="heartRate" stroke="#4285F4" name="Heart Rate (bpm)" />
                          <Line type="monotone" dataKey="bloodPressureSystolic" stroke="#1A73E8" name="BP Systolic (mmHg)" />
                          <Line type="monotone" dataKey="bloodPressureDiastolic" stroke="#33C3F0" name="BP Diastolic (mmHg)" />
                          <Line type="monotone" dataKey="oxygenSaturation" stroke="#82ca9d" name="O2 Saturation (%)" />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                    
                    <Separator />
                    
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Time</TableHead>
                          <TableHead>Temp (°C)</TableHead>
                          <TableHead>BP (mmHg)</TableHead>
                          <TableHead>Heart Rate</TableHead>
                          <TableHead>O₂ Sat (%)</TableHead>
                          <TableHead>Pain (0-10)</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {vitalSigns.length === 0 ? (
                          <TableRow>
                            <TableCell colSpan={6} className="text-center">No vital signs recorded</TableCell>
                          </TableRow>
                        ) : (
                          vitalSigns.map(vital => (
                            <TableRow key={vital.id}>
                              <TableCell>{format(new Date(vital.timestamp), 'MMM d, HH:mm')}</TableCell>
                              <TableCell>{vital.temperature}</TableCell>
                              <TableCell>{vital.bloodPressureSystolic}/{vital.bloodPressureDiastolic}</TableCell>
                              <TableCell>{vital.heartRate}</TableCell>
                              <TableCell>{vital.oxygenSaturation || '-'}</TableCell>
                              <TableCell>{vital.painLevel || '-'}</TableCell>
                            </TableRow>
                          ))
                        )}
                      </TableBody>
                    </Table>
                    
                    <div className="flex justify-end">
                      <Button asChild>
                        <Link to={`/nurse/patients/${patient.id}/vitals/new`}>Add Vital Signs</Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="treatments">
                <Card>
                  <CardHeader>
                    <CardTitle>Treatments & Procedures</CardTitle>
                    <CardDescription>Medical treatments and procedures for the patient</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Date & Time</TableHead>
                          <TableHead>Description</TableHead>
                          <TableHead>Performed By</TableHead>
                          <TableHead>Type</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Results</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {treatments.length === 0 ? (
                          <TableRow>
                            <TableCell colSpan={6} className="text-center">No treatments recorded</TableCell>
                          </TableRow>
                        ) : (
                          treatments.map(treatment => (
                            <TableRow key={treatment.id}>
                              <TableCell>{format(new Date(treatment.timestamp), 'MMM d, HH:mm')}</TableCell>
                              <TableCell className="font-medium">{treatment.description}</TableCell>
                              <TableCell>{treatment.performedBy}</TableCell>
                              <TableCell>
                                <Badge variant="outline" className="capitalize">
                                  {treatment.type}
                                </Badge>
                              </TableCell>
                              <TableCell>
                                <Badge 
                                  variant={
                                    treatment.status === 'completed' ? 'default' :
                                    treatment.status === 'in-progress' ? 'secondary' :
                                    treatment.status === 'scheduled' ? 'outline' : 'destructive'
                                  }
                                  className={
                                    treatment.status === 'completed' ? 'bg-green-500 hover:bg-green-600' :
                                    treatment.status === 'cancelled' ? 'bg-destructive' : ''
                                  }
                                >
                                  {treatment.status}
                                </Badge>
                              </TableCell>
                              <TableCell>{treatment.results || '-'}</TableCell>
                            </TableRow>
                          ))
                        )}
                      </TableBody>
                    </Table>
                    
                    <div className="flex justify-end">
                      <Button asChild>
                        <Link to={`/nurse/patients/${patient.id}/treatment/new`}>Add Treatment</Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="medications">
                <Card>
                  <CardHeader>
                    <CardTitle>Medications</CardTitle>
                    <CardDescription>Current and past medications</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Medication</TableHead>
                          <TableHead>Dosage</TableHead>
                          <TableHead>Frequency</TableHead>
                          <TableHead>Start Date</TableHead>
                          <TableHead>End Date</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Instructions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {medications.length === 0 ? (
                          <TableRow>
                            <TableCell colSpan={7} className="text-center">No medications recorded</TableCell>
                          </TableRow>
                        ) : (
                          medications.map(medication => (
                            <TableRow key={medication.id}>
                              <TableCell className="font-medium">{medication.name}</TableCell>
                              <TableCell>{medication.dosage}</TableCell>
                              <TableCell>{medication.frequency}</TableCell>
                              <TableCell>{format(new Date(medication.startDate), 'MMM d, yyyy')}</TableCell>
                              <TableCell>{medication.endDate ? format(new Date(medication.endDate), 'MMM d, yyyy') : '-'}</TableCell>
                              <TableCell>
                                <Badge 
                                  variant={
                                    medication.status === 'active' ? 'default' :
                                    medication.status === 'completed' ? 'secondary' : 'outline'
                                  }
                                  className={medication.status === 'active' ? 'bg-green-500 hover:bg-green-600' : ''}
                                >
                                  {medication.status}
                                </Badge>
                              </TableCell>
                              <TableCell>{medication.instructions || '-'}</TableCell>
                            </TableRow>
                          ))
                        )}
                      </TableBody>
                    </Table>
                    
                    <div className="flex justify-end">
                      <Button asChild>
                        <Link to={`/nurse/patients/${patient.id}/medication/new`}>Add Medication</Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="status">
                <Card>
                  <CardHeader>
                    <CardTitle>Patient Status</CardTitle>
                    <CardDescription>Overall condition and status updates</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {patientStatus.length === 0 ? (
                      <div className="text-center py-8 text-muted-foreground">
                        No status updates recorded
                      </div>
                    ) : (
                      patientStatus.map((status, index) => (
                        <div key={status.id} className="border rounded-lg p-4">
                          <div className="flex justify-between items-start">
                            <div>
                              <p className="text-sm text-muted-foreground">
                                {format(new Date(status.timestamp), 'MMMM d, yyyy • HH:mm')}
                              </p>
                            </div>
                          </div>
                          
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                            <div>
                              <h4 className="text-sm font-medium">Breathing</h4>
                              <p className="capitalize">{status.breathing}</p>
                            </div>
                            <div>
                              <h4 className="text-sm font-medium">Mobility</h4>
                              <p className="capitalize">{status.mobility}</p>
                            </div>
                            <div>
                              <h4 className="text-sm font-medium">Eating</h4>
                              <p className="capitalize">{status.eating}</p>
                            </div>
                            <div>
                              <h4 className="text-sm font-medium">Consciousness</h4>
                              <p className="capitalize">{status.consciousness}</p>
                            </div>
                          </div>
                          
                          {status.notes && (
                            <div className="mt-4 bg-muted/50 p-3 rounded">
                              <h4 className="text-sm font-medium mb-1">Notes</h4>
                              <p className="text-sm">{status.notes}</p>
                            </div>
                          )}
                          
                          {index !== patientStatus.length - 1 && <Separator className="mt-4" />}
                        </div>
                      ))
                    )}
                    
                    <div className="flex justify-end">
                      <Button asChild>
                        <Link to={`/nurse/patients/${patient.id}/status/new`}>Update Status</Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="investigations">
                <Card>
                  <CardHeader>
                    <CardTitle>Investigations</CardTitle>
                    <CardDescription>Medical tests and their results</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Type</TableHead>
                          <TableHead>Ordered Date</TableHead>
                          <TableHead>Scheduled Date</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Results</TableHead>
                          <TableHead>Available Date</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {investigations.length === 0 ? (
                          <TableRow>
                            <TableCell colSpan={6} className="text-center">No investigations recorded</TableCell>
                          </TableRow>
                        ) : (
                          investigations.map(investigation => (
                            <TableRow key={investigation.id}>
                              <TableCell className="font-medium capitalize">{investigation.type.replace('-', ' ')}</TableCell>
                              <TableCell>{format(new Date(investigation.orderedDate), 'MMM d, yyyy')}</TableCell>
                              <TableCell>
                                {investigation.scheduledDate 
                                  ? format(new Date(investigation.scheduledDate), 'MMM d, yyyy')
                                  : '-'
                                }
                              </TableCell>
                              <TableCell>
                                <Badge 
                                  variant={
                                    investigation.status === 'completed' ? 'default' :
                                    investigation.status === 'scheduled' ? 'secondary' :
                                    investigation.status === 'ordered' ? 'outline' : 'destructive'
                                  }
                                  className={investigation.status === 'completed' ? 'bg-green-500 hover:bg-green-600' : ''}
                                >
                                  {investigation.status}
                                </Badge>
                              </TableCell>
                              <TableCell className="max-w-xs truncate">
                                {investigation.results || '-'}
                              </TableCell>
                              <TableCell>
                                {investigation.resultAvailableDate 
                                  ? format(new Date(investigation.resultAvailableDate), 'MMM d, yyyy')
                                  : '-'
                                }
                              </TableCell>
                            </TableRow>
                          ))
                        )}
                      </TableBody>
                    </Table>
                    
                    <div className="flex justify-end">
                      <Button asChild>
                        <Link to={`/nurse/patients/${patient.id}/investigation/new`}>Add Investigation</Link>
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
