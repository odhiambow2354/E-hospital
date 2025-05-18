
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { AppShell } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Patient } from "@/types";
import { getPatient, updatePatient } from "@/services/api";
import { useToast } from "@/components/ui/use-toast";
import { Separator } from "@/components/ui/separator";

const UpdatePatient = () => {
  const { id } = useParams<{ id: string }>();
  const [patient, setPatient] = useState<Patient | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();
  
  // Form states
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [roomNumber, setRoomNumber] = useState("");
  const [diagnosis, setDiagnosis] = useState("");
  const [doctorName, setDoctorName] = useState("");
  const [doctorSpecialization, setDoctorSpecialization] = useState("");
  const [kinName, setKinName] = useState("");
  const [kinRelationship, setKinRelationship] = useState("");
  const [kinPhone, setKinPhone] = useState("");
  const [kinEmail, setKinEmail] = useState("");
  
  useEffect(() => {
    const fetchPatient = async () => {
      if (!id) return;
      
      try {
        setLoading(true);
        const patientData = await getPatient(id);
        setPatient(patientData);
        
        // Populate form fields
        setName(patientData.name || "");
        setAge(patientData.age?.toString() || "");
        setGender(patientData.gender || "");
        setRoomNumber(patientData.roomNumber || "");
        setDiagnosis(patientData.diagnosis || "");
        
        if (patientData.doctor) {
          setDoctorName(patientData.doctor.name || "");
          setDoctorSpecialization(patientData.doctor.specialization || "");
        }
        
        if (patientData.nextOfKin) {
          setKinName(patientData.nextOfKin.name || "");
          setKinRelationship(patientData.nextOfKin.relationship || "");
          setKinPhone(patientData.nextOfKin.phone || "");
          setKinEmail(patientData.nextOfKin.email || "");
        }
      } catch (error) {
        console.error("Error fetching patient:", error);
        toast({
          title: "Error",
          description: "Could not load patient information. Please try again.",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };
    
    fetchPatient();
  }, [id, toast]);
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!patient || !id) return;
    
    try {
      setSaving(true);
      
      const updatedPatient = {
        ...patient,
        name,
        age: age ? parseInt(age) : undefined,
        gender: gender as "male" | "female" | "other" | undefined,
        roomNumber,
        diagnosis,
        doctor: {
          ...(patient.doctor || { id: "unknown" }),
          name: doctorName,
          specialization: doctorSpecialization,
        },
        nextOfKin: {
          ...(patient.nextOfKin || { id: "unknown" }),
          name: kinName,
          relationship: kinRelationship,
          phone: kinPhone,
          phoneNumber: kinPhone,
          email: kinEmail,
        },
      };
      
      await updatePatient(id, updatedPatient);
      
      toast({
        title: "Patient Updated",
        description: "Patient information has been successfully updated.",
      });
      
      navigate(`/nurse/patients/${id}`);
    } catch (error) {
      console.error("Error updating patient:", error);
      toast({
        title: "Update Failed",
        description: "Could not update patient information. Please try again.",
        variant: "destructive",
      });
    } finally {
      setSaving(false);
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
            <a href="/nurse/patients">Return to Patient List</a>
          </Button>
        </div>
      </AppShell>
    );
  }
  
  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold">Update Patient</h1>
          <p className="text-muted-foreground">Update patient information and details.</p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Patient Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input 
                    id="name" 
                    value={name} 
                    onChange={(e) => setName(e.target.value)} 
                    required 
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="age">Age</Label>
                  <Input 
                    id="age" 
                    type="number" 
                    value={age} 
                    onChange={(e) => setAge(e.target.value)}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="gender">Gender</Label>
                  <select 
                    id="gender"
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
                  >
                    <option value="">Select Gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="roomNumber">Room Number</Label>
                  <Input 
                    id="roomNumber" 
                    value={roomNumber} 
                    onChange={(e) => setRoomNumber(e.target.value)}
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="diagnosis">Diagnosis</Label>
                <Textarea 
                  id="diagnosis" 
                  value={diagnosis} 
                  onChange={(e) => setDiagnosis(e.target.value)}
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Doctor Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="doctorName">Doctor Name</Label>
                  <Input 
                    id="doctorName" 
                    value={doctorName} 
                    onChange={(e) => setDoctorName(e.target.value)}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="doctorSpecialization">Specialization</Label>
                  <Input 
                    id="doctorSpecialization" 
                    value={doctorSpecialization} 
                    onChange={(e) => setDoctorSpecialization(e.target.value)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Next of Kin</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="kinName">Full Name</Label>
                  <Input 
                    id="kinName" 
                    value={kinName} 
                    onChange={(e) => setKinName(e.target.value)}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="kinRelationship">Relationship</Label>
                  <Input 
                    id="kinRelationship" 
                    value={kinRelationship} 
                    onChange={(e) => setKinRelationship(e.target.value)}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="kinPhone">Phone</Label>
                  <Input 
                    id="kinPhone" 
                    value={kinPhone} 
                    onChange={(e) => setKinPhone(e.target.value)}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="kinEmail">Email</Label>
                  <Input 
                    id="kinEmail" 
                    type="email" 
                    value={kinEmail} 
                    onChange={(e) => setKinEmail(e.target.value)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <div className="flex justify-end gap-4">
            <Button 
              type="button" 
              variant="outline" 
              onClick={() => navigate(`/nurse/patients/${id}`)}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={saving}>
              {saving ? "Saving..." : "Update Patient"}
            </Button>
          </div>
        </form>
      </div>
    </AppShell>
  );
};

export default UpdatePatient;
