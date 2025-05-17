
import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useToast } from "@/components/ui/use-toast";
import UpdatePatientStatusForm from "./forms/UpdatePatientStatusForm";
import { PatientStatusRecord } from "@/types";

const PatientStatusFormPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [open, setOpen] = useState(true);
  
  const handleOpenChange = (isOpen: boolean) => {
    setOpen(isOpen);
    if (!isOpen) {
      navigate(`/nurse/patients/${id}`);
    }
  };
  
  const handleSuccess = (status: PatientStatusRecord) => {
    toast({
      title: "Success",
      description: "Patient status updated successfully",
    });
    handleOpenChange(false);
  };
  
  if (!id) {
    navigate("/nurse/patients");
    return null;
  }
  
  return (
    <UpdatePatientStatusForm
      patientId={id}
      open={open}
      onOpenChange={handleOpenChange}
      onSuccess={handleSuccess}
    />
  );
};

export default PatientStatusFormPage;
