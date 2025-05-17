
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Dialog } from "@/components/ui/dialog";
import { useToast } from "@/components/ui/use-toast";
import AddVitalsForm from "./forms/AddVitalsForm";
import { getPatientById } from "@/services/api";
import { VitalSigns } from "@/types";

const VitalsFormPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [open, setOpen] = useState(true);
  
  const handleClose = () => {
    setOpen(false);
    navigate(`/nurse/patients/${id}`);
  };
  
  const handleSuccess = (vitalSigns: VitalSigns) => {
    toast({
      title: "Success",
      description: "Vital signs recorded successfully",
    });
    handleClose();
  };
  
  if (!id) {
    navigate("/nurse/patients");
    return null;
  }
  
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <AddVitalsForm
        patientId={id}
        onSuccess={handleSuccess}
        handleClose={handleClose}
      />
    </Dialog>
  );
};

export default VitalsFormPage;
