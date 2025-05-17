import { useState } from "react";
import { useToast } from "@/components/ui/use-toast";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { PatientStatusRecord } from "@/types";
import { updatePatientStatus } from "@/services/api";

const formSchema = z.object({
  breathing: z.enum(['normal', 'difficulty', 'assisted']),
  mobility: z.enum(['normal', 'limited', 'bedridden', 'assisted']),
  eating: z.enum(['normal', 'limited', 'assisted', 'tube']),
  consciousness: z.enum(['alert', 'confused', 'drowsy', 'unconscious']),
  notes: z.string().optional(),
});

interface UpdatePatientStatusFormProps {
  patientId: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess: (status: PatientStatusRecord) => void;
}

const UpdatePatientStatusForm = ({ patientId, open, onOpenChange, onSuccess }: UpdatePatientStatusFormProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      breathing: "normal",
      mobility: "normal",
      eating: "normal",
      consciousness: "alert",
      notes: "",
    },
  });
  
  const handleClose = () => {
    form.reset();
    onOpenChange(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const timestamp = new Date().toISOString();
      
      // Ensure consciousness is one of the allowed values
      const consciousness = form.getValues("consciousness") as "alert" | "confused" | "drowsy" | "unconscious";
      
      const newStatus = await updatePatientStatus({
        patientId,
        timestamp,
        breathing: form.getValues("breathing"),
        mobility: form.getValues("mobility"),
        eating: form.getValues("eating"),
        consciousness: consciousness, // Use the properly typed value
        notes: form.getValues("notes") || "",
        createdAt: timestamp, // Added missing required field
        updatedAt: timestamp  // Added missing required field
      });
      
      toast({
        title: "Success",
        description: "Patient status has been updated successfully."
      });
      
      onSuccess(newStatus);
      handleClose();
    } catch (error) {
      console.error("Error updating patient status:", error);
      toast({
        title: "Error",
        description: "Failed to update patient status. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Update Patient Status</DialogTitle>
          <DialogDescription>
            Record the latest status and condition of the patient.
          </DialogDescription>
        </DialogHeader>
        
        <Form {...form}>
          <form onSubmit={handleSubmit} className="space-y-6">
            <FormField
              control={form.control}
              name="breathing"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Breathing</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select breathing" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="normal">Normal</SelectItem>
                      <SelectItem value="difficulty">Difficulty</SelectItem>
                      <SelectItem value="assisted">Assisted</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="mobility"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Mobility</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select mobility" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="normal">Normal</SelectItem>
                      <SelectItem value="limited">Limited</SelectItem>
                      <SelectItem value="bedridden">Bedridden</SelectItem>
                      <SelectItem value="assisted">Assisted</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="eating"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Eating</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select eating" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="normal">Normal</SelectItem>
                      <SelectItem value="limited">Limited</SelectItem>
                      <SelectItem value="assisted">Assisted</SelectItem>
                      <SelectItem value="tube">Tube</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="consciousness"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Consciousness</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select consciousness" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="alert">Alert</SelectItem>
                      <SelectItem value="confused">Confused</SelectItem>
                      <SelectItem value="drowsy">Drowsy</SelectItem>
                      <SelectItem value="unconscious">Unconscious</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="notes"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Notes</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Any additional notes about the patient's condition?"
                      className="resize-none"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <DialogFooter>
              <Button type="button" variant="ghost" onClick={handleClose}>
                Cancel
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Updating..." : "Update Status"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};

export default UpdatePatientStatusForm;
