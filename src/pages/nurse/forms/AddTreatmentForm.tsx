
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/components/ui/use-toast";
import { Treatment } from "@/types";
import { addTreatment } from "@/services/api";

interface AddTreatmentFormProps {
  patientId: string;
  open: boolean;
  onClose: () => void;
  onSuccess: (treatment: Treatment) => void;
}

const AddTreatmentForm: React.FC<AddTreatmentFormProps> = ({ patientId, open, onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    description: "",
    type: "medication" as "medication" | "procedure" | "test" | "other",
    performedBy: "",
    notes: ""
  });
  const [isSubmitting, setSubmitting] = useState(false);
  const { toast } = useToast();
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  const handleSelectChange = (value: string) => {
    setFormData(prev => ({ 
      ...prev, 
      type: value as "medication" | "procedure" | "test" | "other" 
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.description || !formData.type) {
      toast({
        title: "Error",
        description: "Please fill all required fields.",
        variant: "destructive"
      });
      return;
    }
    
    setSubmitting(true);
    try {
      const timestamp = new Date().toISOString();
      
      const newTreatment = await addTreatment({
        patientId,
        timestamp: timestamp,
        description: formData.description,
        type: formData.type,
        performedBy: formData.performedBy || "Staff",
        notes: formData.notes || "",
        status: 'completed',
        createdAt: timestamp,
        updatedAt: timestamp
      });
      
      toast({
        title: "Success",
        description: "Treatment has been recorded successfully."
      });
      
      onSuccess(newTreatment);
      handleClose();
    } catch (error) {
      console.error("Error adding treatment:", error);
      toast({
        title: "Error",
        description: "Failed to record treatment. Please try again.",
        variant: "destructive"
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleClose = () => {
    onClose();
    setFormData({
      description: "",
      type: "medication",
      performedBy: "",
      notes: ""
    });
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Record Treatment</DialogTitle>
          <DialogDescription>
            Record a new treatment or procedure for the patient.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="description" className="text-right">
              Description
            </Label>
            <Input
              type="text"
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="type" className="text-right">
              Type
            </Label>
            <Select 
              value={formData.type} 
              onValueChange={handleSelectChange}
            >
              <SelectTrigger id="type" className="col-span-3">
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="medication">Medication</SelectItem>
                <SelectItem value="procedure">Procedure</SelectItem>
                <SelectItem value="test">Test</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="performedBy" className="text-right">
              Performed By
            </Label>
            <Input
              type="text"
              id="performedBy"
              name="performedBy"
              value={formData.performedBy}
              onChange={handleInputChange}
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-start gap-4">
            <Label htmlFor="notes" className="text-right mt-2">
              Notes
            </Label>
            <textarea
              id="notes"
              name="notes"
              value={formData.notes}
              onChange={handleInputChange}
              className="col-span-3 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 h-24"
            />
          </div>
          <DialogFooter>
            <Button type="button" variant="secondary" onClick={handleClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Recording..." : "Record Treatment"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddTreatmentForm;
