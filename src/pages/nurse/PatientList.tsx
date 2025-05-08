
import { useState, useEffect } from "react";
import { AppShell } from "@/components/AppShell";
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
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreVertical, Eye, FileText } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";

const NursePatientList = () => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [filteredPatients, setFilteredPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  
  useEffect(() => {
    const fetchPatients = async () => {
      try {
        const data = await getPatients();
        // Only show active patients for nurses
        const activePatients = data.filter(patient => patient.isActive);
        // Sort by newest first
        const sortedPatients = [...activePatients].sort((a, b) => 
          new Date(b.admissionDate).getTime() - new Date(a.admissionDate).getTime()
        );
        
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
    navigate(`/nurse/patients/${patientId}`);
  };
  
  const handleUpdatePatient = (patientId: string) => {
    navigate(`/nurse/patients/${patientId}/update`);
  };
  
  return (
    <AppShell>
      <div className="space-y-4 md:space-y-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold mb-1 md:mb-2">My Patients</h1>
          <p className="text-sm md:text-base text-muted-foreground">View and update patient info</p>
        </div>
        
        <div className="bg-white rounded-lg border shadow-sm">
          <div className="p-3 md:p-4 border-b">
            <Input
              placeholder="Search patients..."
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
                    {!isMobile && <TableHead>Room</TableHead>}
                    {!isMobile && <TableHead>Admission</TableHead>}
                    <TableHead>Diagnosis</TableHead>
                    {!isMobile && <TableHead>Doctor</TableHead>}
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredPatients.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={isMobile ? 3 : 6} className="text-center py-6 md:py-8 text-muted-foreground">
                        {searchQuery ? "No matches" : "No patients"}
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredPatients.map((patient) => (
                      <TableRow key={patient.id} className="group">
                        <TableCell className="font-medium text-sm">{patient.name}</TableCell>
                        {!isMobile && <TableCell className="text-sm">{patient.roomNumber || "-"}</TableCell>}
                        {!isMobile && <TableCell className="text-sm">{new Date(patient.admissionDate).toLocaleDateString()}</TableCell>}
                        <TableCell className="text-sm">{patient.diagnosis || "-"}</TableCell>
                        {!isMobile && <TableCell className="text-sm">{patient.doctor?.name || "-"}</TableCell>}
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
                                <span>View</span>
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => handleUpdatePatient(patient.id)}>
                                <FileText className="mr-2 h-4 w-4" />
                                <span>Update</span>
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

export default NursePatientList;
