
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AppShell } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/ui/use-toast";
import { addVitalSigns } from "@/services/api";
import { ArrowLeft } from "lucide-react";

const AddVitalsForm = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  
  const [vitals, setVitals] = useState({
    temperature: "",
    bloodPressureSystolic: "",
    bloodPressureDiastolic: "",
    heartRate: "",
    respiratoryRate: "",
    oxygenSaturation: "",
    painLevel: "",
    bloodSugar: ""
  });
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setVitals({
      ...vitals,
      [e.target.name]: e.target.value
    });
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id) return;
    
    setLoading(true);
    try {
      await addVitalSigns({
        patientId: id,
        timestamp: new Date().toISOString(),
        temperature: vitals.temperature ? parseFloat(vitals.temperature) : undefined,
        bloodPressureSystolic: vitals.bloodPressureSystolic ? parseFloat(vitals.bloodPressureSystolic) : undefined,
        bloodPressureDiastolic: vitals.bloodPressureDiastolic ? parseFloat(vitals.bloodPressureDiastolic) : undefined,
        heartRate: vitals.heartRate ? parseFloat(vitals.heartRate) : undefined,
        respiratoryRate: vitals.respiratoryRate ? parseFloat(vitals.respiratoryRate) : undefined,
        oxygenSaturation: vitals.oxygenSaturation ? parseFloat(vitals.oxygenSaturation) : undefined,
        painLevel: vitals.painLevel ? parseFloat(vitals.painLevel) : undefined,
        bloodSugar: vitals.bloodSugar ? parseFloat(vitals.bloodSugar) : undefined,
      });
      
      toast({
        title: "Success",
        description: "Vital signs recorded successfully",
      });
      
      navigate(`/nurse/patients/${id}`);
    } catch (error) {
      console.error("Error adding vital signs:", error);
      toast({
        title: "Error",
        description: "Failed to record vital signs",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <AppShell>
      <div className="space-y-4">
        <div className="flex items-center">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => navigate(`/nurse/patients/${id}`)}
            className="mr-2"
          >
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back
          </Button>
          <h1 className="text-2xl font-bold">Record Vital Signs</h1>
        </div>
        
        <Card>
          <CardHeader>
            <CardTitle>Patient Vitals</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="temperature">Temperature (°C)</Label>
                  <Input
                    id="temperature"
                    name="temperature"
                    type="number"
                    step="0.1"
                    value={vitals.temperature}
                    onChange={handleChange}
                    placeholder="36.5"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-2">
                    <Label htmlFor="bloodPressureSystolic">Blood Pressure (systolic)</Label>
                    <Input
                      id="bloodPressureSystolic"
                      name="bloodPressureSystolic"
                      type="number"
                      value={vitals.bloodPressureSystolic}
                      onChange={handleChange}
                      placeholder="120"
                    />
                  </div>
                  <div className="space-y-2 pt-6">
                    <Input
                      id="bloodPressureDiastolic"
                      name="bloodPressureDiastolic"
                      type="number"
                      value={vitals.bloodPressureDiastolic}
                      onChange={handleChange}
                      placeholder="80"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="heartRate">Heart Rate (bpm)</Label>
                  <Input
                    id="heartRate"
                    name="heartRate"
                    type="number"
                    value={vitals.heartRate}
                    onChange={handleChange}
                    placeholder="80"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="respiratoryRate">Respiratory Rate (/min)</Label>
                  <Input
                    id="respiratoryRate"
                    name="respiratoryRate"
                    type="number"
                    value={vitals.respiratoryRate}
                    onChange={handleChange}
                    placeholder="16"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="oxygenSaturation">Oxygen Saturation (%)</Label>
                  <Input
                    id="oxygenSaturation"
                    name="oxygenSaturation"
                    type="number"
                    value={vitals.oxygenSaturation}
                    onChange={handleChange}
                    placeholder="98"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="painLevel">Pain Level (0-10)</Label>
                  <Input
                    id="painLevel"
                    name="painLevel"
                    type="number"
                    min="0"
                    max="10"
                    value={vitals.painLevel}
                    onChange={handleChange}
                    placeholder="0"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="bloodSugar">Blood Sugar (mg/dL)</Label>
                  <Input
                    id="bloodSugar"
                    name="bloodSugar"
                    type="number"
                    value={vitals.bloodSugar}
                    onChange={handleChange}
                    placeholder="100"
                  />
                </div>
              </div>
              
              <div className="flex justify-end space-x-2 pt-4">
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => navigate(`/nurse/patients/${id}`)}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={loading}>
                  {loading ? "Saving..." : "Save Vitals"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
};

export default AddVitalsForm;
