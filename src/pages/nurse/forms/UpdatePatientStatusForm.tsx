
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AppShell } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/components/ui/use-toast";
import { updatePatientStatus } from "@/services/api";
import { ArrowLeft } from "lucide-react";

const UpdatePatientStatusForm = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  
  const [status, setStatus] = useState({
    breathing: "normal",
    mobility: "normal",
    eating: "normal",
    consciousness: "alert",
    notes: ""
  });
  
  const handleSelectChange = (name: string, value: string) => {
    setStatus({
      ...status,
      [name]: value
    });
  };
  
  const handleNotesChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setStatus({
      ...status,
      notes: e.target.value
    });
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id) return;
    
    setLoading(true);
    try {
      await updatePatientStatus({
        patientId: id,
        timestamp: new Date().toISOString(),
        breathing: status.breathing as "normal" | "difficulty" | "assisted",
        mobility: status.mobility as "normal" | "limited" | "bedridden" | "assisted",
        eating: status.eating as "normal" | "limited" | "assisted" | "tube",
        consciousness: status.consciousness as "alert" | "drowsy" | "confused" | "unconscious",
        notes: status.notes
      });
      
      toast({
        title: "Success",
        description: "Patient status updated successfully",
      });
      
      navigate(`/nurse/patients/${id}`);
    } catch (error) {
      console.error("Error updating patient status:", error);
      toast({
        title: "Error",
        description: "Failed to update patient status",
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
          <h1 className="text-2xl font-bold">Update Patient Status</h1>
        </div>
        
        <Card>
          <CardHeader>
            <CardTitle>Patient Status</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="breathing">Breathing</Label>
                  <Select 
                    value={status.breathing} 
                    onValueChange={(value) => handleSelectChange("breathing", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select breathing status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="normal">Normal</SelectItem>
                      <SelectItem value="difficulty">Difficulty</SelectItem>
                      <SelectItem value="assisted">Assisted</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="mobility">Mobility</Label>
                  <Select 
                    value={status.mobility} 
                    onValueChange={(value) => handleSelectChange("mobility", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select mobility status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="normal">Normal</SelectItem>
                      <SelectItem value="limited">Limited</SelectItem>
                      <SelectItem value="assisted">Assisted</SelectItem>
                      <SelectItem value="bedridden">Bedridden</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="eating">Eating</Label>
                  <Select 
                    value={status.eating} 
                    onValueChange={(value) => handleSelectChange("eating", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select eating status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="normal">Normal</SelectItem>
                      <SelectItem value="limited">Limited</SelectItem>
                      <SelectItem value="assisted">Assisted</SelectItem>
                      <SelectItem value="tube">Tube Feeding</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="consciousness">Consciousness</Label>
                  <Select 
                    value={status.consciousness} 
                    onValueChange={(value) => handleSelectChange("consciousness", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select consciousness status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="alert">Alert</SelectItem>
                      <SelectItem value="drowsy">Drowsy</SelectItem>
                      <SelectItem value="confused">Confused</SelectItem>
                      <SelectItem value="unconscious">Unconscious</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="notes">Notes</Label>
                <Textarea
                  id="notes"
                  value={status.notes}
                  onChange={handleNotesChange}
                  placeholder="Additional notes about patient's condition"
                  rows={3}
                />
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
                  {loading ? "Saving..." : "Update Status"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
};

export default UpdatePatientStatusForm;
