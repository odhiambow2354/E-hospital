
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
import { Search, Filter, Plus, DollarSign, MoreVertical, Eye, Receipt, CreditCard } from "lucide-react";
import { Bill, Patient, BillItem } from "@/types";
import { getPatients } from "@/services/api";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";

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

// Helper to get stored bills from localStorage
const getStoredBills = (): Bill[] => {
  try {
    const storedBills = localStorage.getItem("finance_bills");
    return storedBills ? JSON.parse(storedBills) : [];
  } catch (error) {
    console.error("Error getting stored bills:", error);
    return [];
  }
};

const FinanceBills = () => {
  const [bills, setBills] = useState<BillWithPatientName[]>([]);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [showAddBillDialog, setShowAddBillDialog] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState<string>("");
  const [showAddBillItemDialog, setShowAddBillItemDialog] = useState(false);
  const [selectedBillId, setSelectedBillId] = useState<string | null>(null);
  const [billItem, setBillItem] = useState<Partial<BillItem>>({
    description: "",
    amount: 0,
    category: "room",
    date: new Date().toISOString().split('T')[0],
  });
  const { toast } = useToast();
  const navigate = useNavigate();
  
  useEffect(() => {
    const fetchPatients = async () => {
      try {
        const patientsData = await getPatients();
        setPatients(patientsData);
        
        // Get stored bills from localStorage
        const storedBills = getStoredBills();
        
        // Combine mock bills with stored bills
        const allBills = [...MOCK_BILLS, ...storedBills];
        
        // Add patient names to bills
        const billsWithPatientNames = allBills.map(bill => {
          const patient = patientsData.find(p => p.id === bill.patientId);
          
          // Only include bills that have a matching patient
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
    
    // Create a new bill
    const newBill: Bill = {
      id: `bill-${Date.now()}`,
      patientId: selectedPatient,
      totalAmount: 0,
      paidAmount: 0,
      dueDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // due in 15 days
      status: "pending",
      items: []
    };
    
    // Add patient name to bill
    const patient = patients.find(p => p.id === selectedPatient);
    if (!patient) {
      toast({
        title: "Error",
        description: "Selected patient not found",
        variant: "destructive",
      });
      return;
    }
    
    // Save to localStorage
    const storedBills = getStoredBills();
    localStorage.setItem("finance_bills", JSON.stringify([...storedBills, newBill]));
    
    // Add to bills state
    const billWithPatientName: BillWithPatientName = {
      ...newBill,
      patientName: patient.name
    };
    
    setBills(prevBills => [...prevBills, billWithPatientName]);
    
    toast({
      title: "Success",
      description: "New bill created successfully",
    });
    
    // Close dialog and reset selected patient
    setShowAddBillDialog(false);
    setSelectedPatient("");
  };

  const handleAddBillItem = () => {
    if (!selectedBillId || !billItem.description || !billItem.amount) {
      toast({
        title: "Error",
        description: "Please fill out all required fields",
        variant: "destructive",
      });
      return;
    }
    
    // Find the selected bill
    const updatedBills = bills.map(bill => {
      if (bill.id === selectedBillId) {
        // Create new item
        const newItem: BillItem = {
          id: `item-${Date.now()}`,
          description: billItem.description!,
          amount: billItem.amount!,
          category: billItem.category || "other",
          date: billItem.date || new Date().toISOString().split('T')[0]
        };
        
        // Add item to bill
        const updatedItems = [...bill.items, newItem];
        const totalAmount = updatedItems.reduce((sum, item) => sum + item.amount, 0);
        
        // Return updated bill
        return {
          ...bill,
          items: updatedItems,
          totalAmount
        };
      }
      return bill;
    });
    
    // Update bills state
    setBills(updatedBills);
    
    // Save to localStorage (only the ones that aren't mock bills)
    const mockBillIds = MOCK_BILLS.map(b => b.id);
    const billsToSave = updatedBills
      .filter(b => !mockBillIds.includes(b.id))
      .map(({ patientName, ...bill }) => bill); // Remove patientName property
      
    localStorage.setItem("finance_bills", JSON.stringify(billsToSave));
    
    toast({
      title: "Success",
      description: "Bill item added successfully",
    });
    
    // Close dialog and reset form
    setShowAddBillItemDialog(false);
    setSelectedBillId(null);
    setBillItem({
      description: "",
      amount: 0,
      category: "room",
      date: new Date().toISOString().split('T')[0],
    });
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
      <div className="space-y-4 md:space-y-6 p-4">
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
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Bill ID</TableHead>
                    <TableHead>Patient</TableHead>
                    <TableHead className="hidden md:table-cell">Due Date</TableHead>
                    <TableHead className="hidden md:table-cell text-right">Amount</TableHead>
                    <TableHead className="text-right">Balance</TableHead>
                    <TableHead className="text-center">Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredBills.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={7} className="text-center py-6 text-muted-foreground">
                        No bills found.
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredBills.map((bill) => (
                      <TableRow key={bill.id}>
                        <TableCell>{bill.id}</TableCell>
                        <TableCell>{bill.patientName}</TableCell>
                        <TableCell className="hidden md:table-cell">
                          {new Date(bill.dueDate).toLocaleDateString()}
                        </TableCell>
                        <TableCell className="hidden md:table-cell text-right">
                          {new Intl.NumberFormat("en-US", { 
                            style: "currency", 
                            currency: "KES",
                            minimumFractionDigits: 0,
                            maximumFractionDigits: 0 
                          }).format(bill.totalAmount)}
                        </TableCell>
                        <TableCell className="text-right">
                          {new Intl.NumberFormat("en-US", { 
                            style: "currency", 
                            currency: "KES",
                            minimumFractionDigits: 0,
                            maximumFractionDigits: 0 
                          }).format(bill.totalAmount - bill.paidAmount)}
                        </TableCell>
                        <TableCell className="text-center">
                          <Badge variant={getBadgeVariant(bill.status)} className="capitalize">
                            {bill.status}
                          </Badge>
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
                              <DropdownMenuItem onClick={() => navigate(`/finance/bills/${bill.patientId}`)}>
                                <Eye className="mr-2 h-4 w-4" />
                                <span>View Details</span>
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => {
                                setSelectedBillId(bill.id);
                                setShowAddBillItemDialog(true);
                              }}>
                                <Receipt className="mr-2 h-4 w-4" />
                                <span>Add Item</span>
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => navigate(`/finance/bills/${bill.patientId}/payment`)}>
                                <CreditCard className="mr-2 h-4 w-4" />
                                <span>Record Payment</span>
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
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
      
      {/* Add Bill Item Dialog */}
      <Dialog open={showAddBillItemDialog} onOpenChange={setShowAddBillItemDialog}>
        <DialogContent className="sm:max-w-md max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Add Bill Item</DialogTitle>
            <DialogDescription>
              Add a new item to the patient's bill.
            </DialogDescription>
          </DialogHeader>
          
          <div className="py-4 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Input
                id="description"
                value={billItem.description}
                onChange={(e) => setBillItem({...billItem, description: e.target.value})}
                placeholder="e.g., Consultation, Medication, Lab Test"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="amount">Amount (KES)</Label>
              <Input
                id="amount"
                type="number"
                min="0"
                value={billItem.amount}
                onChange={(e) => setBillItem({...billItem, amount: parseFloat(e.target.value)})}
                placeholder="0"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Select
                value={billItem.category}
                onValueChange={(value) => setBillItem({...billItem, category: value})}
              >
                <SelectTrigger id="category">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="room">Room Charges</SelectItem>
                  <SelectItem value="consultation">Consultation</SelectItem>
                  <SelectItem value="procedure">Procedure/Surgery</SelectItem>
                  <SelectItem value="medication">Medication</SelectItem>
                  <SelectItem value="lab">Laboratory</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="date">Date</Label>
              <Input
                id="date"
                type="date"
                value={billItem.date}
                onChange={(e) => setBillItem({...billItem, date: e.target.value})}
              />
            </div>
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => {
              setShowAddBillItemDialog(false);
              setSelectedBillId(null);
            }}>
              Cancel
            </Button>
            <Button onClick={handleAddBillItem}>
              Add Item
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AppShell>
  );
};

export default FinanceBills;
