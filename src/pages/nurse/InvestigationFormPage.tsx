
import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Dialog } from "@/components/ui/dialog";
import { useToast } from "@/components/ui/use-toast";
import AddInvestigationForm from "./forms/AddInvestigationForm";
import { Investigation } from "@/types";

const InvestigationFormPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [open, setOpen] = useState(true);
  
  const handleClose = () => {
    setOpen(false);
    navigate(`/nurse/patients/${id}`);
  };
  
  const handleSuccess = (investigation: Investigation) => {
    toast({
      title: "Success",
      description: "Investigation added successfully",
    });
    handleClose();
  };
  
  if (!id) {
    navigate("/nurse/patients");
    return null;
  }
  
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <AddInvestigationForm
        patientId={id}
        onSuccess={handleSuccess}
        handleClose={handleClose}
      />
    </Dialog>
  );
};

export default InvestigationFormPage;
