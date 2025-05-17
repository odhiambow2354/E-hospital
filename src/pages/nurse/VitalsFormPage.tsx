
import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useToast } from "@/components/ui/use-toast";
import AddVitalsForm from "./forms/AddVitalsForm";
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
  
  const handleSuccess = (vitals: VitalSigns) => {
    toast({
      title: "Success",
      description: "Vitals recorded successfully",
    });
    handleClose();
  };
  
  if (!id) {
    navigate("/nurse/patients");
    return null;
  }
  
  return (
    <AddVitalsForm
      patientId={id}
      onSuccess={handleSuccess}
      handleClose={handleClose}
    />
  );
};

export default VitalsFormPage;
