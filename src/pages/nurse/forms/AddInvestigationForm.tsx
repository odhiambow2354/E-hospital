import { useState } from "react";
import { useToast } from "@/components/ui/use-toast";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Investigation } from "@/types";
import { addInvestigation } from "@/services/api";

interface AddInvestigationFormProps {
  patientId: string;
  onSuccess: (investigation: Investigation) => void;
  handleClose: () => void;
}

const AddInvestigationForm = ({ patientId, onSuccess, handleClose }: AddInvestigationFormProps) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    type: "",
    orderedDate: new Date().toISOString().split('T')[0],
    scheduledDate: new Date().toISOString().split('T')[0],
    status: "ordered" as "ordered" | "scheduled" | "completed" | "cancelled",
  });
  const [isSubmitting, setSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prevData => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.type || !formData.orderedDate) {
      toast({
        title: "Error",
        description: "Please fill all required fields.",
        variant: "destructive"
      });
      return;
    }
    
    setSubmitting(true);
    try {
      const newInvestigation = await addInvestigation({
        patientId,
        type: formData.type,
        orderedDate: formData.orderedDate,
        scheduledDate: formData.scheduledDate || "",
        status: formData.status,
        date: formData.scheduledDate || formData.orderedDate, // Added missing required field
        result: "", // Added missing required field
        createdAt: new Date().toISOString(), // Added missing required field
        updatedAt: new Date().toISOString()  // Added missing required field
      });
      
      toast({
        title: "Success",
        description: "Investigation has been added successfully."
      });
      
      onSuccess(newInvestigation);
      handleClose();
    } catch (error) {
      console.error("Error adding investigation:", error);
      toast({
        title: "Error",
        description: "Failed to add investigation. Please try again.",
        variant: "destructive"
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <DialogContent className="sm:max-w-[425px]">
      <DialogHeader>
        <DialogTitle>Add Investigation</DialogTitle>
        <DialogDescription>
          Record a new medical investigation for the patient.
        </DialogDescription>
      </DialogHeader>
      <form onSubmit={handleSubmit} className="grid gap-4 py-4">
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="type" className="text-right">
            Test Type
          </Label>
          <Input
            type="text"
            id="type"
            name="type"
            value={formData.type}
            onChange={handleChange}
            className="col-span-3"
          />
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="orderedDate" className="text-right">
            Ordered Date
          </Label>
          <Input
            type="date"
            id="orderedDate"
            name="orderedDate"
            value={formData.orderedDate}
            onChange={handleChange}
            className="col-span-3"
          />
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="scheduledDate" className="text-right">
            Scheduled Date
          </Label>
          <Input
            type="date"
            id="scheduledDate"
            name="scheduledDate"
            value={formData.scheduledDate}
            onChange={handleChange}
            className="col-span-3"
          />
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="status" className="text-right">
            Status
          </Label>
          <select
            id="status"
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 col-span-3"
          >
            <option value="ordered">Ordered</option>
            <option value="scheduled">Scheduled</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="secondary">
              Cancel
            </Button>
          </DialogClose>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Adding..." : "Add Investigation"}
          </Button>
        </DialogFooter>
      </form>
    </DialogContent>
  );
};

export default AddInvestigationForm;
