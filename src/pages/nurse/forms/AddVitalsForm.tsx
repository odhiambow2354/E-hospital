import { useState } from "react";
import { Button } from "@/components/ui/button";
import { DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/ui/use-toast";
import { VitalSigns } from "@/types";
import { addVitalSigns } from "@/services/api";

interface AddVitalsFormProps {
  patientId: string;
  onSuccess: (vitalSigns: VitalSigns) => void;
  handleClose: () => void;
}

const AddVitalsForm = ({ patientId, onSuccess, handleClose }: AddVitalsFormProps) => {
  const [formData, setFormData] = useState({
    temperature: "",
    bloodPressureSystolic: "",
    bloodPressureDiastolic: "",
    heartRate: "",
    respiratoryRate: "",
    oxygenSaturation: "",
    painLevel: "",
    bloodSugar: ""
  });
  const [submitting, setSubmitting] = useState(false);
  const { toast } = useToast();
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    
    try {
      const timestamp = new Date().toISOString();
      
      const newVitals = await addVitalSigns({
        patientId,
        timestamp,
        temperature: parseFloat(formData.temperature) || 0,
        bloodPressureSystolic: parseFloat(formData.bloodPressureSystolic) || 0,
        bloodPressureDiastolic: parseFloat(formData.bloodPressureDiastolic) || 0,
        heartRate: parseFloat(formData.heartRate) || 0,
        respiratoryRate: parseFloat(formData.respiratoryRate) || 0,
        oxygenSaturation: parseFloat(formData.oxygenSaturation) || 0,
        painLevel: parseFloat(formData.painLevel) || 0,
        bloodSugar: parseFloat(formData.bloodSugar) || 0,
        createdAt: timestamp, // Added missing required field
        updatedAt: timestamp  // Added missing required field
      });
      
      toast({
        title: "Success",
        description: "Vital signs have been recorded successfully."
      });
      
      onSuccess(newVitals);
      handleClose();
    } catch (error) {
      console.error("Error adding vital signs:", error);
      toast({
        title: "Error",
        description: "Failed to record vital signs. Please try again.",
        variant: "destructive"
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <DialogContent className="sm:max-w-md">
      <DialogHeader>
        <DialogTitle>Record Vital Signs</DialogTitle>
        <DialogDescription>
          Enter the patient's current vital signs.
        </DialogDescription>
      </DialogHeader>
      <form onSubmit={handleSubmit} className="grid gap-4 py-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="temperature">Temperature (°C)</Label>
            <Input
              id="temperature"
              name="temperature"
              type="number"
              step="0.1"
              placeholder="36.5"
              value={formData.temperature}
              onChange={handleChange}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="bloodPressure">Blood Pressure (mmHg)</Label>
            <div className="flex gap-2">
              <Input
                id="bloodPressureSystolic"
                name="bloodPressureSystolic"
                type="number"
                placeholder="120"
                value={formData.bloodPressureSystolic}
                onChange={handleChange}
              />
              /
              <Input
                id="bloodPressureDiastolic"
                name="bloodPressureDiastolic"
                type="number"
                placeholder="80"
                value={formData.bloodPressureDiastolic}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="heartRate">Heart Rate (bpm)</Label>
            <Input
              id="heartRate"
              name="heartRate"
              type="number"
              placeholder="72"
              value={formData.heartRate}
              onChange={handleChange}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="respiratoryRate">Respiratory Rate (breaths/min)</Label>
            <Input
              id="respiratoryRate"
              name="respiratoryRate"
              type="number"
              placeholder="16"
              value={formData.respiratoryRate}
              onChange={handleChange}
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="oxygenSaturation">Oxygen Saturation (%)</Label>
            <Input
              id="oxygenSaturation"
              name="oxygenSaturation"
              type="number"
              placeholder="98"
              value={formData.oxygenSaturation}
              onChange={handleChange}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="painLevel">Pain Level (1-10)</Label>
            <Input
              id="painLevel"
              name="painLevel"
              type="number"
              placeholder="0"
              value={formData.painLevel}
              onChange={handleChange}
            />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="bloodSugar">Blood Sugar (mg/dL)</Label>
          <Input
            id="bloodSugar"
            name="bloodSugar"
            type="number"
            placeholder="90"
            value={formData.bloodSugar}
            onChange={handleChange}
          />
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="secondary">
              Cancel
            </Button>
          </DialogClose>
          <Button type="submit" disabled={submitting}>
            {submitting ? "Saving..." : "Save Vitals"}
          </Button>
        </DialogFooter>
      </form>
    </DialogContent>
  );
};

export default AddVitalsForm;
