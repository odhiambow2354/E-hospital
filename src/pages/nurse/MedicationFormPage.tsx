
import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useToast } from "@/components/ui/use-toast";
import AddMedicationForm from "./forms/AddMedicationForm";
import { Medication } from "@/types";

const MedicationFormPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [open, setOpen] = useState(true);
  
  const handleClose = () => {
    setOpen(false);
    navigate(`/nurse/patients/${id}`);
  };
  
  const handleSuccess = (medication: Medication) => {
    toast({
      title: "Success",
      description: "Medication added successfully",
    });
    handleClose();
  };
  
  if (!id) {
    navigate("/nurse/patients");
    return null;
  }
  
  return (
    <AddMedicationForm
      patientId={id}
      open={open}
      onClose={handleClose}
      onSuccess={handleSuccess}
    />
  );
};

export default MedicationFormPage;
