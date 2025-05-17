
import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useToast } from "@/components/ui/use-toast";
import AddTreatmentForm from "./forms/AddTreatmentForm";
import { Treatment } from "@/types";

const TreatmentFormPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [open, setOpen] = useState(true);
  
  const handleClose = () => {
    setOpen(false);
    navigate(`/nurse/patients/${id}`);
  };
  
  const handleSuccess = (treatment: Treatment) => {
    toast({
      title: "Success",
      description: "Treatment recorded successfully",
    });
    handleClose();
  };
  
  if (!id) {
    navigate("/nurse/patients");
    return null;
  }
  
  return (
    <AddTreatmentForm
      patientId={id}
      open={open}
      onClose={handleClose}
      onSuccess={handleSuccess}
    />
  );
};

export default TreatmentFormPage;
