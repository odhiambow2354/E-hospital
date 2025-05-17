import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { AppShell } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/components/ui/use-toast";
import { Patient, Doctor } from "@/types";
import { getPatient, updatePatient } from "@/services/api";
import { Separator } from "@/components/ui/separator";

const UpdatePatient = () => {
  const { id } = useParams<{ id: string }>();
  const [patient, setPatient] = useState<Patient | null>(null);
  const [formValues, setFormValues] = useState<Partial<Patient>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPatient = async () => {
      if (!id) return;

      try {
        setLoading(true);
        const patientData = await getPatient(id);
        setPatient(patientData);
        setFormValues({
          name: patientData.name,
          age: patientData.age,
          gender: patientData.gender,
          roomNumber: patientData.roomNumber,
          diagnosis: patientData.diagnosis,
          status: patientData.status,
          isActive: patientData.isActive,
          admissionDate: patientData.admissionDate,
          dischargeDate: patientData.dischargeDate,
          dateOfBirth: patientData.dateOfBirth,
          address: patientData.address,
          email: patientData.email,
          contactNumber: patientData.contactNumber,
        });
      } catch (error) {
        console.error("Error fetching patient:", error);
        toast({
          title: "Error",
          description: "Failed to load patient data. Please try again.",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchPatient();
  }, [id, toast]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormValues(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  // Fix gender handling in handleGenderChange
  const handleGenderChange = (selectedValue: string) => {
    setFormValues(prevState => ({
      ...prevState,
      // Ensure gender is one of the allowed types
      gender: selectedValue as "Male" | "Female" | "Other"
    }));
  };

  // Fix status handling in handleStatusChange
  const handleStatusChange = (selectedValue: string) => {
    setFormValues(prevState => ({
      ...prevState,
      // Ensure status is one of the allowed types
      status: selectedValue as "Stable" | "Critical" | "Improving" | "Deteriorating" | "Discharged"
    }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setFormValues(prevState => ({
      ...prevState,
      [name]: checked
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id) return;

    try {
      setSaving(true);
      if (patient) {
        // Ensure formValues.gender is one of the allowed values
        const gender = formValues.gender as "Male" | "Female" | "Other" | undefined;
        const status = formValues.status as "Stable" | "Critical" | "Improving" | "Deteriorating" | "Discharged" | undefined;

        await updatePatient(id, {
          ...formValues,
          gender: gender || patient.gender,
          status: status || patient.status
        });
        toast({
          title: "Patient Updated",
          description: "Patient information has been successfully updated.",
        });
        navigate(`/nurse/patients/${id}`);
      }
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
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold">Edit Patient</h1>
            <p className="text-muted-foreground">Update patient information</p>
          </div>
          <Button onClick={() => navigate(`/nurse/patients/${id}`)}>
            Back to Patient
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Personal Information</CardTitle>
            <CardDescription>Update patient's basic details</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  name="name"
                  value={formValues.name || ""}
                  onChange={handleInputChange}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="age">Age</Label>
                <Input
                  id="age"
                  name="age"
                  type="number"
                  value={formValues.age || ""}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="gender">Gender</Label>
              <Select onValueChange={handleGenderChange} defaultValue={patient.gender}>
                <SelectTrigger id="gender">
                  <SelectValue placeholder="Select gender" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Male">Male</SelectItem>
                  <SelectItem value="Female">Female</SelectItem>
                  <SelectItem value="Other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="dateOfBirth">Date of Birth</Label>
                <Input
                  type="date"
                  id="dateOfBirth"
                  name="dateOfBirth"
                  value={formValues.dateOfBirth || ""}
                  onChange={handleInputChange}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="roomNumber">Room Number</Label>
                <Input
                  id="roomNumber"
                  name="roomNumber"
                  value={formValues.roomNumber || ""}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="address">Address</Label>
              <Input
                id="address"
                name="address"
                value={formValues.address || ""}
                onChange={handleInputChange}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formValues.email || ""}
                  onChange={handleInputChange}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contactNumber">Contact Number</Label>
                <Input
                  id="contactNumber"
                  name="contactNumber"
                  value={formValues.contactNumber || ""}
                  onChange={handleInputChange}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Medical Information</CardTitle>
            <CardDescription>Update patient's medical details</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="space-y-2">
              <Label htmlFor="diagnosis">Diagnosis</Label>
              <Input
                id="diagnosis"
                name="diagnosis"
                value={formValues.diagnosis || ""}
                onChange={handleInputChange}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="status">Status</Label>
              <Select onValueChange={handleStatusChange} defaultValue={patient.status}>
                <SelectTrigger id="status">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Stable">Stable</SelectItem>
                  <SelectItem value="Critical">Critical</SelectItem>
                  <SelectItem value="Improving">Improving</SelectItem>
                  <SelectItem value="Deteriorating">Deteriorating</SelectItem>
                  <SelectItem value="Discharged">Discharged</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="admissionDate">Admission Date</Label>
                <Input
                  type="date"
                  id="admissionDate"
                  name="admissionDate"
                  value={formValues.admissionDate || ""}
                  onChange={handleInputChange}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="dischargeDate">Discharge Date</Label>
                <Input
                  type="date"
                  id="dischargeDate"
                  name="dischargeDate"
                  value={formValues.dischargeDate || ""}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Label htmlFor="isActive">Active</Label>
              <Input
                type="checkbox"
                id="isActive"
                name="isActive"
                checked={formValues.isActive || false}
                onChange={handleCheckboxChange}
              />
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end space-x-2">
          <Button variant="outline" onClick={() => navigate(`/nurse/patients/${id}`)}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} disabled={saving}>
            {saving ? "Saving..." : "Update Patient"}
          </Button>
        </div>
      </div>
    </AppShell>
  );
};

export default UpdatePatient;
