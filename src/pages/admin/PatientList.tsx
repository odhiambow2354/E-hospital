
import { useState, useEffect } from "react";
import { AppShell } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Patient } from "@/types";
import { getPatients } from "@/services/api";
import { Badge } from "@/components/ui/badge";
import { Link, useNavigate } from "react-router-dom";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useToast } from "@/hooks/use-toast";
import { MoreVertical, Printer, UserMinus, Eye } from "lucide-react";

const PatientList = () => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [filteredPatients, setFilteredPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const { toast } = useToast();
  const navigate = useNavigate();
  
  useEffect(() => {
    const fetchPatients = async () => {
      try {
        const data = await getPatients();
        // Sort patients to show newly added ones at the top
        const sortedPatients = [...data].sort((a, b) => {
          // First sort by active status (active patients first)
          if (a.isActive !== b.isActive) {
            return a.isActive ? -1 : 1;
          }
          // Then sort by admission date (newest first)
          return new Date(b.admissionDate).getTime() - new Date(a.admissionDate).getTime();
        });
        
        setPatients(sortedPatients);
        setFilteredPatients(sortedPatients);
      } catch (error) {
        console.error("Error fetching patients:", error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchPatients();
  }, []);
  
  useEffect(() => {
    if (searchQuery.trim() === "") {
      setFilteredPatients(patients);
    } else {
      const query = searchQuery.toLowerCase();
      const filtered = patients.filter(patient => 
        patient.name.toLowerCase().includes(query) || 
        patient.roomNumber?.toLowerCase().includes(query) ||
        patient.diagnosis?.toLowerCase().includes(query)
      );
      setFilteredPatients(filtered);
    }
  }, [searchQuery, patients]);

  const handleViewPatient = (patientId: string) => {
    // Navigate to the patient detail page
    navigate(`/admin/patients/${patientId}`);
  };

  const handleDischargePatient = (patient: Patient) => {
    // In a real app, this would make an API call
    toast({
      title: "Patient discharged",
      description: `${patient.name} has been discharged from the hospital.`,
    });
    
    // Update local state to reflect the change and remove from active list
    const updatedPatients = patients.filter(p => p.id !== patient.id);
    setPatients(updatedPatients);
    setFilteredPatients(updatedPatients.filter(p => 
      searchQuery.trim() === "" || 
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      p.roomNumber?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.diagnosis?.toLowerCase().includes(searchQuery.toLowerCase())
    ));
  };

  const handlePrintDetails = (patient: Patient) => {
    toast({
      title: "Printing details",
      description: `Preparing to print details for ${patient.name}.`,
    });
    // In a real app, this would trigger a print function
  };
  
  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold mb-2">Patients</h1>
            <p className="text-muted-foreground">Manage and view patient information</p>
          </div>
          <Button asChild>
            <Link to="/admin/patients/new">Add New Patient</Link>
          </Button>
        </div>
        
        <div className="bg-white rounded-lg border shadow-sm">
          <div className="p-4 border-b">
            <Input
              placeholder="Search patients by name, room, or diagnosis..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="max-w-md"
            />
          </div>
          
          <div className="overflow-x-auto">
            {loading ? (
              <div className="flex justify-center items-center p-8">
                <div className="h-8 w-8 border-4 border-t-primary border-r-transparent border-b-primary border-l-transparent rounded-full animate-spin"></div>
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Room</TableHead>
                    <TableHead>Admission Date</TableHead>
                    <TableHead>Diagnosis</TableHead>
                    <TableHead>Primary Doctor</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredPatients.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                        {searchQuery ? "No patients match your search" : "No patients found"}
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredPatients.map((patient) => (
                      <TableRow key={patient.id} className="group">
                        <TableCell className="font-medium">{patient.name}</TableCell>
                        <TableCell>{patient.roomNumber || "-"}</TableCell>
                        <TableCell>{new Date(patient.admissionDate).toLocaleDateString()}</TableCell>
                        <TableCell>{patient.diagnosis || "Not specified"}</TableCell>
                        <TableCell>{patient.doctor?.name || "-"}</TableCell>
                        <TableCell>
                          <Badge variant="default" className="bg-green-500 hover:bg-green-600">Active</Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                                <span className="sr-only">Open menu</span>
                                <MoreVertical className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem onClick={() => handleViewPatient(patient.id)}>
                                <Eye className="mr-2 h-4 w-4" />
                                <span>View Details</span>
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => handlePrintDetails(patient)}>
                                <Printer className="mr-2 h-4 w-4" />
                                <span>Print Details</span>
                              </DropdownMenuItem>
                              <DropdownMenuItem 
                                onClick={() => handleDischargePatient(patient)}
                                className="text-red-500 hover:text-red-600 hover:bg-red-50 focus:bg-red-50"
                              >
                                <UserMinus className="mr-2 h-4 w-4" />
                                <span>Discharge Patient</span>
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            )}
          </div>
        </div>
      </div>
    </AppShell>
  );
};

export default PatientList;
