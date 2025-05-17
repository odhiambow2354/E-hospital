
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { AppShell } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/components/ui/use-toast";
import { Search, Filter, Plus, DollarSign } from "lucide-react";
import { Bill, Patient } from "@/types";
import { getPatients } from "@/services/api";
import { ScrollArea } from "@/components/ui/scroll-area";

// Mock bills data
const MOCK_BILLS: Bill[] = [
  {
    id: "bill-001",
    patientId: "patient-001",
    totalAmount: 15000,
    paidAmount: 10000,
    dueDate: "2023-06-15",
    status: "partial",
    items: [
      {
        id: "item-001",
        description: "Room charges",
        amount: 5000,
        date: "2023-06-01",
        category: "room"
      },
      {
        id: "item-002",
        description: "Lab tests",
        amount: 3000,
        date: "2023-06-02",
        category: "procedure"
      },
      {
        id: "item-003",
        description: "Medication",
        amount: 7000,
        date: "2023-06-03",
        category: "medication"
      }
    ]
  },
  {
    id: "bill-002",
    patientId: "patient-002",
    totalAmount: 8000,
    paidAmount: 8000,
    dueDate: "2023-06-10",
    status: "paid",
    items: [
      {
        id: "item-004",
        description: "Doctor consultation",
        amount: 2000,
        date: "2023-06-05",
        category: "consultation"
      },
      {
        id: "item-005",
        description: "Medication",
        amount: 6000,
        date: "2023-06-05",
        category: "medication"
      }
    ]
  },
  {
    id: "bill-003",
    patientId: "patient-003",
    totalAmount: 12000,
    paidAmount: 0,
    dueDate: "2023-06-20",
    status: "pending",
    items: [
      {
        id: "item-006",
        description: "Surgery",
        amount: 10000,
        date: "2023-06-08",
        category: "procedure"
      },
      {
        id: "item-007",
        description: "Post-op medication",
        amount: 2000,
        date: "2023-06-08",
        category: "medication"
      }
    ]
  },
  {
    id: "bill-004",
    patientId: "patient-004",
    totalAmount: 5000,
    paidAmount: 0,
    dueDate: "2023-06-01",
    status: "overdue",
    items: [
      {
        id: "item-008",
        description: "Emergency room visit",
        amount: 3000,
        date: "2023-05-28",
        category: "other"
      },
      {
        id: "item-009",
        description: "X-ray",
        amount: 2000,
        date: "2023-05-28",
        category: "procedure"
      }
    ]
  }
];

// Define BillWithPatientName interface that extends Bill
interface BillWithPatientName extends Bill {
  patientName: string;
}

const FinanceBills = () => {
  const [bills, setBills] = useState<BillWithPatientName[]>([]);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [showAddBillDialog, setShowAddBillDialog] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState<string>("");
  const { toast } = useToast();
  const navigate = useNavigate();
  
  useEffect(() => {
    const fetchPatients = async () => {
      try {
        const patientsData = await getPatients();
        setPatients(patientsData);
        
        // Add patient names to bills, ensuring no Unknown Patient entries
        const billsWithPatientNames = MOCK_BILLS.map(bill => {
          const patient = patientsData.find(p => p.id === bill.patientId);
          
          // Skip bills that don't have a matching patient
          if (!patient) {
            return null;
          }
          
          return {
            ...bill,
            patientName: patient.name
          };
        }).filter(bill => bill !== null) as BillWithPatientName[];
        
        setBills(billsWithPatientNames);
      } catch (error) {
        console.error("Error fetching patients:", error);
        toast({
          title: "Error",
          description: "Failed to load patient data",
          variant: "destructive",
        });
      }
    };
    
    fetchPatients();
  }, [toast]);
  
  const filteredBills = bills.filter(bill => {
    const matchesSearch = bill.patientName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         bill.id.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === "all" || bill.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });
  
  const handleAddBill = () => {
    if (!selectedPatient) {
      toast({
        title: "Error",
        description: "Please select a patient",
        variant: "destructive",
      });
      return;
    }
    
    toast({
      title: "Success",
      description: "Redirecting to create bill",
    });
    
    // Navigate to the hospital bill page for the selected patient
    navigate(`/finance/bills/${selectedPatient}`);
    setShowAddBillDialog(false);
  };
  
  const getBadgeVariant = (status: string) => {
    switch (status) {
      case "paid":
        return "outline";
      case "partial":
        return "secondary";
      case "pending":
        return "default";
      case "overdue":
        return "destructive";
      default:
        return "default";
    }
  };
  
  return (
    <AppShell>
      <div className="space-y-4 md:space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold mb-1 md:mb-2">Patient Billing</h1>
            <p className="text-sm md:text-base text-muted-foreground">Manage all patient bills</p>
          </div>
          
          <Button onClick={() => setShowAddBillDialog(true)} size="sm" className="md:w-auto w-full">
            <Plus className="h-4 w-4 mr-1" /> New Bill
          </Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Total Outstanding</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center">
                <DollarSign className="h-5 w-5 mr-2 text-primary" />
                <span className="text-2xl font-bold">
                  {new Intl.NumberFormat("en-US", { 
                    style: "currency", 
                    currency: "KES",
                    minimumFractionDigits: 0,
                    maximumFractionDigits: 0
                  }).format(
                    bills.reduce((total, bill) => total + (bill.totalAmount - bill.paidAmount), 0)
                  )}
                </span>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Overdue Bills</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center">
                <span className="text-2xl font-bold">
                  {bills.filter(bill => bill.status === "overdue").length}
                </span>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Pending Bills</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center">
                <span className="text-2xl font-bold">
                  {bills.filter(bill => bill.status === "pending").length}
                </span>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Paid Bills</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center">
                <span className="text-2xl font-bold">
                  {bills.filter(bill => bill.status === "paid").length}
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
        
        <div className="flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
          <div className="relative w-full md:w-auto">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
            <Input
              placeholder="Search bills or patients..."
              className="pl-10 w-full md:w-72"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-gray-500" />
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full md:w-40">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Bills</SelectItem>
                <SelectItem value="paid">Paid</SelectItem>
                <SelectItem value="partial">Partially Paid</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="overdue">Overdue</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        
        <Card>
          <CardHeader>
            <CardTitle>Billing Records</CardTitle>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[calc(100vh-400px)] md:h-auto">
              <div className="w-full">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-2">Bill ID</th>
                      <th className="text-left py-3 px-2">Patient</th>
                      <th className="text-left py-3 px-2 hidden md:table-cell">Due Date</th>
                      <th className="text-right py-3 px-2 hidden md:table-cell">Amount</th>
                      <th className="text-right py-3 px-2">Balance</th>
                      <th className="text-center py-3 px-2">Status</th>
                      <th className="text-right py-3 px-2">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredBills.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="text-center py-6 text-muted-foreground">
                          No bills found.
                        </td>
                      </tr>
                    ) : (
                      filteredBills.map((bill) => (
                        <tr key={bill.id} className="border-b">
                          <td className="py-3 px-2">{bill.id}</td>
                          <td className="py-3 px-2">{bill.patientName}</td>
                          <td className="py-3 px-2 hidden md:table-cell">
                            {new Date(bill.dueDate).toLocaleDateString()}
                          </td>
                          <td className="py-3 px-2 text-right hidden md:table-cell">
                            {new Intl.NumberFormat("en-US", { 
                              style: "currency", 
                              currency: "KES",
                              minimumFractionDigits: 0,
                              maximumFractionDigits: 0 
                            }).format(bill.totalAmount)}
                          </td>
                          <td className="py-3 px-2 text-right">
                            {new Intl.NumberFormat("en-US", { 
                              style: "currency", 
                              currency: "KES",
                              minimumFractionDigits: 0,
                              maximumFractionDigits: 0 
                            }).format(bill.totalAmount - bill.paidAmount)}
                          </td>
                          <td className="py-3 px-2 text-center">
                            <Badge variant={getBadgeVariant(bill.status)} className="capitalize">
                              {bill.status}
                            </Badge>
                          </td>
                          <td className="py-3 px-2 text-right">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => navigate(`/finance/bills/${bill.patientId}`)}
                            >
                              View
                            </Button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>
      
      {/* Add Bill Dialog - Only showing patients already in the system */}
      <Dialog open={showAddBillDialog} onOpenChange={setShowAddBillDialog}>
        <DialogContent className="sm:max-w-md max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Create New Bill</DialogTitle>
            <DialogDescription>
              Select a patient to create a new bill.
            </DialogDescription>
          </DialogHeader>
          
          <div className="py-4">
            <div className="space-y-2">
              <Label htmlFor="patient">Select Patient</Label>
              <Select value={selectedPatient} onValueChange={setSelectedPatient}>
                <SelectTrigger id="patient">
                  <SelectValue placeholder="Select patient" />
                </SelectTrigger>
                <SelectContent className="max-h-[300px]">
                  {patients.length > 0 ? (
                    patients.map((patient) => (
                      <SelectItem key={patient.id} value={patient.id}>
                        {patient.name}
                      </SelectItem>
                    ))
                  ) : (
                    <SelectItem value="no-patients" disabled>
                      No patients available
                    </SelectItem>
                  )}
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAddBillDialog(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddBill}>
              Create Bill
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AppShell>
  );
};

export default FinanceBills;
