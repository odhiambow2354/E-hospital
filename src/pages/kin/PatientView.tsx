import { useState, useEffect } from "react";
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
  Investigation,
  Bill 
} from "@/types";
import { 
  getPatient, 
  getPatientVitalSigns, 
  getPatientTreatments, 
  getPatientMedications,
  getPatientStatus,
  getPatientInvestigations,
  getPatientBill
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
import { Link } from "react-router-dom";
import { FileText, PhoneCall, PhoneIncoming, PhoneOutgoing, Pill, Video } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useIsMobile } from "@/hooks/use-mobile";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";

const KinPatientView = () => {
  // For demo purposes, let's show the first patient in dummy data
  // Later, this would come from the user's relationship
  const patientId = "1";
  
  const [patient, setPatient] = useState<Patient | null>(null);
  const [vitalSigns, setVitalSigns] = useState<VitalSigns[]>([]);
  const [treatments, setTreatments] = useState<Treatment[]>([]);
  const [medications, setMedications] = useState<Medication[]>([]);
  const [patientStatus, setPatientStatus] = useState<PatientStatus[]>([]);
  const [investigations, setInvestigations] = useState<Investigation[]>([]);
  const [bill, setBill] = useState<Bill | null>(null);
  const [loading, setLoading] = useState(true);
  const [callDialogOpen, setCallDialogOpen] = useState(false);
  const [callStatus, setCallStatus] = useState<'idle' | 'calling' | 'receiving' | 'ongoing'>('idle');
  const [callerName, setCallerName] = useState('');
  const { toast } = useToast();
  const { user } = useAuth();
  const isMobile = useIsMobile();

  useEffect(() => {
    const fetchPatientData = async () => {
      if (!patientId) return;
      
      setLoading(true);
      try {
        const patientData = await getPatient(patientId);
        setPatient(patientData);
        
        // Fetch additional patient data in parallel
        const [vitalSignsData, treatmentsData, medicationsData, statusData, investigationsData, billData] = await Promise.all([
          getPatientVitalSigns(patientId),
          getPatientTreatments(patientId),
          getPatientMedications(patientId),
          getPatientStatus(patientId),
          getPatientInvestigations(patientId),
          getPatientBill(patientId)
        ]);
        
        setVitalSigns(vitalSignsData);
        setTreatments(treatmentsData);
        setMedications(medicationsData);
        setPatientStatus(statusData);
        setInvestigations(investigationsData);
        setBill(billData);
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
  }, [patientId, toast]);

  // Simulate incoming call
  useEffect(() => {
    const incomingCallTimer = setTimeout(() => {
      // Random chance of receiving a call for demo purposes
      if (Math.random() > 0.85 && callStatus === 'idle') {
        const isNurse = Math.random() > 0.5;
        setCallerName(isNurse ? "Nurse Smith" : "John Doe (Patient)");
        setCallStatus('receiving');
        setCallDialogOpen(true);
      }
    }, 45000); // 45 seconds after page load

    return () => clearTimeout(incomingCallTimer);
  }, [callStatus]);
  
  const handleStartCall = () => {
    setCallStatus('calling');
    setCallerName(patient?.name || 'Patient');
    setCallDialogOpen(true);
    
    // Simulate call connecting after 2 seconds
    setTimeout(() => {
      setCallStatus('ongoing');
      toast({
        title: "Call Connected",
        description: `You are now speaking with ${patient?.name}`,
      });
    }, 2000);
  };
  
  const handleAnswerCall = () => {
    setCallStatus('ongoing');
    toast({
      title: "Call Connected",
      description: `You are now speaking with ${callerName}`,
    });
  };
  
  const handleEndCall = () => {
    setCallDialogOpen(false);
    setCallStatus('idle');
    toast({
      title: "Call Ended",
      description: "The call has been disconnected",
    });
  };
  
  const handleRejectCall = () => {
    setCallDialogOpen(false);
    setCallStatus('idle');
    toast({
      title: "Call Rejected",
      description: "The incoming call was rejected",
    });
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
          <p className="text-muted-foreground mb-4">Unable to find patient information.</p>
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
            <h1 className="text-3xl font-bold mb-1">{patient?.name}</h1>
            <div className="flex items-center gap-2">
              <p className="text-muted-foreground">
                {patient?.age} years • {patient?.gender} • Room {patient?.roomNumber || "N/A"}
              </p>
              {patient?.isActive && (
                <Badge variant="default" className="bg-green-500 hover:bg-green-600">Active</Badge>
              )}
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="flex items-center gap-1" onClick={handleStartCall}>
              <PhoneCall className="h-4 w-4" />
              <span>Call Patient</span>
            </Button>
            <Button variant="outline" className="flex items-center gap-1" asChild>
              <Link to={`/video-call/${patient?.id}`}>
                <Video className="h-4 w-4" />
                <span>Video Call</span>
              </Link>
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
                <p>{patient?.diagnosis || "Not specified"}</p>
              </div>
              <div>
                <h3 className="font-semibold text-sm mb-1">Admission Date</h3>
                <p>{patient?.admissionDate ? format(new Date(patient.admissionDate), 'MMMM d, yyyy') : "N/A"}</p>
              </div>
              <div>
                <h3 className="font-semibold text-sm mb-1">Primary Doctor</h3>
                <p>{patient?.doctor?.name || "Not assigned"}</p>
                {patient?.doctor?.specialization && (
                  <p className="text-sm text-muted-foreground">{patient.doctor.specialization}</p>
                )}
              </div>
              <Separator />
              <div>
                <h3 className="font-semibold text-sm mb-1">Next of Kin</h3>
                {patient?.nextOfKin ? (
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
            <ScrollArea className="w-full">
              <Tabs defaultValue="vitals" className="w-full">
                <TabsList className="mb-4 w-full overflow-x-auto flex whitespace-nowrap">
                  <TabsTrigger value="vitals">Vital Signs</TabsTrigger>
                  <TabsTrigger value="treatments">Treatments</TabsTrigger>
                  <TabsTrigger value="medications">Medications</TabsTrigger>
                  <TabsTrigger value="prescriptions">Prescriptions</TabsTrigger>
                  <TabsTrigger value="status">Status</TabsTrigger>
                  <TabsTrigger value="tests">Medical Tests</TabsTrigger>
                  <TabsTrigger value="bill">Hospital Bill</TabsTrigger>
                </TabsList>
                
                <TabsContent value="vitals">
                  <Card>
                    <CardHeader>
                      <CardTitle>Vital Signs</CardTitle>
                      <CardDescription>Recent vital measurements</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {!isMobile && (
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
                      )}
                      
                      {isMobile && (
                        <div className="flex items-center justify-center p-4 bg-muted/50 rounded-lg mb-2">
                          <div className="flex flex-col items-center text-center">
                            <p className="text-sm text-muted-foreground">Charts are available on larger screens</p>
                          </div>
                        </div>
                      )}
                      
                      <Separator />
                      
                      <ScrollArea className="h-[300px]">
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead>Time</TableHead>
                              <TableHead>Temp (°C)</TableHead>
                              <TableHead>BP (mmHg)</TableHead>
                              <TableHead>Heart Rate</TableHead>
                              <TableHead>O₂ Sat (%)</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {vitalSigns.length === 0 ? (
                              <TableRow>
                                <TableCell colSpan={5} className="text-center">No vital signs recorded</TableCell>
                              </TableRow>
                            ) : (
                              vitalSigns.map(vital => (
                                <TableRow key={vital.id}>
                                  <TableCell>{format(new Date(vital.timestamp), 'MMM d, HH:mm')}</TableCell>
                                  <TableCell>{vital.temperature}</TableCell>
                                  <TableCell>{vital.bloodPressureSystolic}/{vital.bloodPressureDiastolic}</TableCell>
                                  <TableCell>{vital.heartRate}</TableCell>
                                  <TableCell>{vital.oxygenSaturation || '-'}</TableCell>
                                </TableRow>
                              ))
                            )}
                          </TableBody>
                        </Table>
                      </ScrollArea>
                    </CardContent>
                  </Card>
                </TabsContent>
                
                <TabsContent value="treatments">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <FileText className="h-5 w-5" />
                        <span>Treatments & Procedures</span>
                      </CardTitle>
                      <CardDescription>Medical treatments and procedures</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Date & Time</TableHead>
                            <TableHead>Description</TableHead>
                            <TableHead>Performed By</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Results</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {treatments.length === 0 ? (
                            <TableRow>
                              <TableCell colSpan={5} className="text-center">No treatments recorded</TableCell>
                            </TableRow>
                          ) : (
                            treatments.map(treatment => (
                              <TableRow key={treatment.id}>
                                <TableCell>{format(new Date(treatment.timestamp), 'MMM d, HH:mm')}</TableCell>
                                <TableCell className="font-medium">{treatment.description}</TableCell>
                                <TableCell>{treatment.performedBy}</TableCell>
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
                    </CardContent>
                  </Card>
                </TabsContent>
                
                <TabsContent value="medications">
                  <Card>
                    <CardHeader>
                      <CardTitle>Medications</CardTitle>
                      <CardDescription>Current and past medications</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Medication</TableHead>
                            <TableHead>Dosage</TableHead>
                            <TableHead>Frequency</TableHead>
                            <TableHead>Start Date</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Instructions</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {medications.length === 0 ? (
                            <TableRow>
                              <TableCell colSpan={6} className="text-center">No medications recorded</TableCell>
                            </TableRow>
                          ) : (
                            medications.map(medication => (
                              <TableRow key={medication.id}>
                                <TableCell className="font-medium">{medication.name}</TableCell>
                                <TableCell>{medication.dosage}</TableCell>
                                <TableCell>{medication.frequency}</TableCell>
                                <TableCell>{format(new Date(medication.startDate), 'MMM d, yyyy')}</TableCell>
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
                    </CardContent>
                  </Card>
                </TabsContent>
                
                <TabsContent value="prescriptions">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Pill className="h-5 w-5" />
                        <span>Prescriptions</span>
                      </CardTitle>
                      <CardDescription>Current and upcoming prescriptions</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      {medications.filter(med => med.status === 'active').length === 0 ? (
                        <div className="text-center py-6">
                          <p className="text-muted-foreground">No active prescriptions</p>
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {medications
                            .filter(med => med.status === 'active')
                            .map(medication => (
                              <Card key={medication.id} className="border-l-4 border-l-primary">
                                <CardContent className="p-4">
                                  <div className="flex justify-between">
                                    <h3 className="font-semibold">{medication.name}</h3>
                                    <Badge variant="outline">Active</Badge>
                                  </div>
                                  <div className="grid grid-cols-2 gap-2 mt-2">
                                    <div>
                                      <p className="text-xs text-muted-foreground">Dosage</p>
                                      <p className="text-sm">{medication.dosage}</p>
                                    </div>
                                    <div>
                                      <p className="text-xs text-muted-foreground">Frequency</p>
                                      <p className="text-sm">{medication.frequency}</p>
                                    </div>
                                    <div>
                                      <p className="text-xs text-muted-foreground">Start Date</p>
                                      <p className="text-sm">{format(new Date(medication.startDate), 'MMM d, yyyy')}</p>
                                    </div>
                                    <div>
                                      <p className="text-xs text-muted-foreground">End Date</p>
                                      <p className="text-sm">
                                        {medication.endDate 
                                          ? format(new Date(medication.endDate), 'MMM d, yyyy')
                                          : 'Ongoing'
                                        }
                                      </p>
                                    </div>
                                  </div>
                                  {medication.instructions && (
                                    <div className="mt-2">
                                      <p className="text-xs text-muted-foreground">Instructions</p>
                                      <p className="text-sm mt-1 p-2 bg-muted rounded">{medication.instructions}</p>
                                    </div>
                                  )}
                                </CardContent>
                              </Card>
                            ))
                          }
                        </div>
                      )}
                      
                      <Separator />
                      
                      <div className="space-y-2">
                        <h3 className="font-medium">Completed & Discontinued Medications</h3>
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead>Medication</TableHead>
                              <TableHead>Dosage</TableHead>
                              <TableHead>Status</TableHead>
                              <TableHead>Dates</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {medications.filter(med => med.status !== 'active').length === 0 ? (
                              <TableRow>
                                <TableCell colSpan={4} className="text-center">No completed medications</TableCell>
                              </TableRow>
                            ) : (
                              medications
                                .filter(med => med.status !== 'active')
                                .map(med => (
                                  <TableRow key={med.id}>
                                    <TableCell className="font-medium">{med.name}</TableCell>
                                    <TableCell>{med.dosage}</TableCell>
                                    <TableCell>
                                      <Badge 
                                        variant={med.status === 'completed' ? 'secondary' : 'outline'}
                                      >
                                        {med.status}
                                      </Badge>
                                    </TableCell>
                                    <TableCell>
                                      {format(new Date(med.startDate), 'MMM d, yyyy')} - {" "}
                                      {med.endDate ? format(new Date(med.endDate), 'MMM d, yyyy') : 'N/A'}
                                    </TableCell>
                                  </TableRow>
                                ))
                            )}
                          </TableBody>
                        </Table>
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
                    <CardContent>
                      {patientStatus.length === 0 ? (
                        <div className="text-center py-8 text-muted-foreground">
                          No status updates recorded
                        </div>
                      ) : (
                        patientStatus.map((status, index) => (
                          <div key={status.id} className="border rounded-lg p-4 mb-4">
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
                          </div>
                        ))
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>
                
                <TabsContent value="tests">
                  <Card>
                    <CardHeader>
                      <CardTitle>Medical Tests</CardTitle>
                      <CardDescription>Investigations and laboratory results</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Test Type</TableHead>
                            <TableHead>Ordered Date</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Results</TableHead>
                            <TableHead>Available Date</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {investigations.length === 0 ? (
                            <TableRow>
                              <TableCell colSpan={5} className="text-center">No investigations recorded</TableCell>
                            </TableRow>
                          ) : (
                            investigations.map(investigation => (
                              <TableRow key={investigation.id}>
                                <TableCell className="font-medium capitalize">{investigation.type.replace('-', ' ')}</TableCell>
                                <TableCell>{format(new Date(investigation.orderedDate), 'MMM d, yyyy')}</TableCell>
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
                                <TableCell className="max-w-[200px] truncate">{investigation.results || 'Pending'}</TableCell>
                                <TableCell>
                                  {investigation.resultAvailableDate
                                    ? format(new Date(investigation.resultAvailableDate), 'MMM d, yyyy')
                                    : 'Pending'
                                  }
                                </TableCell>
                              </TableRow>
                            ))
                          )}
                        </TableBody>
                      </Table>
                    </CardContent>
                  </Card>
                </TabsContent>
                
                <TabsContent value="bill">
                  <Card>
                    <CardHeader>
                      <CardTitle>Hospital Bill</CardTitle>
                      <CardDescription>Current charges and payment information</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      {bill ? (
                        <>
                          <div className="flex flex-col md:flex-row gap-6 md:gap-12">
                            <div>
                              <h3 className="text-sm font-medium mb-1">Total Amount</h3>
                              <p className="text-3xl font-bold">KES {bill.totalAmount.toFixed(0)}</p>
                            </div>
                            <div>
                              <h3 className="text-sm font-medium mb-1">Paid Amount</h3>
                              <p className="text-3xl font-bold">KES {bill.paidAmount.toFixed(0)}</p>
                            </div>
                            <div>
                              <h3 className="text-sm font-medium mb-1">Balance Due</h3>
                              <p className="text-3xl font-bold">KES {(bill.totalAmount - bill.paidAmount).toFixed(0)}</p>
                            </div>
                            <div>
                              <h3 className="text-sm font-medium mb-1">Due Date</h3>
                              <p className="text-xl">{format(new Date(bill.dueDate), 'MMMM d, yyyy')}</p>
                              <Badge 
                                variant={
                                  bill.status === 'paid' ? 'default' :
                                  bill.status === 'partial' ? 'secondary' :
                                  bill.status === 'pending' ? 'outline' : 'destructive'
                                }
                                className={bill.status === 'paid' ? 'bg-green-500 hover:bg-green-600' : ''}
                              >
                                {bill.status}
                              </Badge>
                            </div>
                          </div>
                          
                          <Separator />
                          
                          <div>
                            <h3 className="text-lg font-medium mb-4">Bill Items</h3>
                            <ScrollArea className="h-[300px]">
                              <Table>
                                <TableHeader>
                                  <TableRow>
                                    <TableHead>Description</TableHead>
                                    <TableHead>Date</TableHead>
                                    <TableHead>Category</TableHead>
                                    <TableHead className="text-right">Amount</TableHead>
                                  </TableRow>
                                </TableHeader>
                                <TableBody>
                                  {bill.items.map(item => (
                                    <TableRow key={item.id}>
                                      <TableCell className="font-medium">{item.description}</TableCell>
                                      <TableCell>{format(new Date(item.date), 'MMM d, yyyy')}</TableCell>
                                      <TableCell className="capitalize">{item.category}</TableCell>
                                      <TableCell className="text-right">KES {item.amount.toFixed(0)}</TableCell>
                                    </TableRow>
                                  ))}
                                  <TableRow>
                                    <TableCell colSpan={3} className="font-bold text-right">Total</TableCell>
                                    <TableCell className="font-bold text-right">KES {bill.totalAmount.toFixed(0)}</TableCell>
                                  </TableRow>
                                </TableBody>
                              </Table>
                            </ScrollArea>
                          </div>
                        </>
                      ) : (
                        <div className="text-center py-8 text-muted-foreground">
                          No billing information available
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </ScrollArea>
          </div>
        </div>
      </div>
      
      {/* Call Dialog */}
      <Dialog open={callDialogOpen} onOpenChange={setCallDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>
              {callStatus === 'calling' && 'Calling...'}
              {callStatus === 'receiving' && 'Incoming Call'}
              {callStatus === 'ongoing' && 'Call Connected'}
            </DialogTitle>
            <DialogDescription>
              {callStatus === 'receiving' 
                ? `${callerName} is calling you`
                : `Call with ${callerName}`
              }
            </DialogDescription>
          </DialogHeader>
          
          <div className="flex flex-col items-center justify-center p-6 space-y-6">
            <div className="h-24 w-24 rounded-full bg-primary/10 flex items-center justify-center">
              {callStatus === 'receiving' && <PhoneIncoming className="h-12 w-12 text-primary animate-pulse" />}
              {callStatus === 'calling' && <PhoneOutgoing className="h-12 w-12 text-primary animate-pulse" />}
              {callStatus === 'ongoing' && <PhoneCall className="h-12 w-12 text-primary" />}
            </div>
            
            <div>
              <p className="text-xl font-medium">{callerName}</p>
              {callStatus === 'ongoing' && <p className="text-sm text-center text-muted-foreground">Call duration: 00:00</p>}
            </div>
          </div>
          
          <div className="flex justify-center gap-4 mt-4">
            {callStatus === 'receiving' ? (
              <>
                <Button variant="destructive" onClick={handleRejectCall}>
                  Reject
                </Button>
                <Button variant="default" className="bg-green-500 hover:bg-green-600" onClick={handleAnswerCall}>
                  Answer
                </Button>
              </>
            ) : (
              <Button variant="destructive" onClick={handleEndCall}>
                End Call
              </Button>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </AppShell>
  );
};

export default KinPatientView;
