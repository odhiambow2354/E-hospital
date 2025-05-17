
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { AppShell } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Patient, Bill, BillItem } from "@/types";
import { getPatient, getPatientBill, updateBill } from "@/services/api";
import { useToast } from "@/components/ui/use-toast";
import { format } from "date-fns";
import { 
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { DollarSign, Plus, Trash } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

const HospitalBill = () => {
  const { id } = useParams<{ id: string }>();
  const [patient, setPatient] = useState<Patient | null>(null);
  const [bill, setBill] = useState<Bill | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();
  
  // New bill item form states
  const [newItem, setNewItem] = useState<Partial<BillItem>>({
    description: "",
    amount: 0,
    date: new Date().toISOString().split('T')[0],
    category: "other"
  });
  
  // Payment form state
  const [paymentAmount, setPaymentAmount] = useState<number>(0);
  
  useEffect(() => {
    const fetchData = async () => {
      if (!id) return;
      
      try {
        setLoading(true);
        const [patientData, billData] = await Promise.all([
          getPatient(id),
          getPatientBill(id)
        ]);
        
        setPatient(patientData);
        
        if (billData) {
          setBill(billData);
        } else {
          // Create a new empty bill if none exists
          setBill({
            id: "new",
            patientId: id,
            totalAmount: 0,
            paidAmount: 0,
            dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            status: "pending",
            items: []
          });
        }
      } catch (error) {
        console.error("Error fetching data:", error);
        toast({
          title: "Error",
          description: "Could not load billing information. Please try again.",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, [id, toast]);
  
  const calculateTotal = (items: BillItem[]) => {
    return items.reduce((sum, item) => sum + item.amount, 0);
  };
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setNewItem(prev => ({ 
      ...prev, 
      [name]: name === "amount" ? parseFloat(value) || 0 : value 
    }));
  };
  
  const addBillItem = () => {
    if (!bill || !newItem.description || !newItem.amount) {
      toast({
        title: "Invalid Item",
        description: "Please provide a description and amount.",
        variant: "destructive",
      });
      return;
    }
    
    const newBillItem: BillItem = {
      id: `item-${Date.now()}`,
      description: newItem.description,
      amount: newItem.amount,
      date: newItem.date || new Date().toISOString(),
      category: (newItem.category as "room" | "medication" | "procedure" | "consultation" | "other") || "other"
    };
    
    const updatedItems = [...bill.items, newBillItem];
    const total = calculateTotal(updatedItems);
    
    setBill({
      ...bill,
      items: updatedItems,
      totalAmount: total,
      status: bill.paidAmount >= total ? "paid" : bill.paidAmount > 0 ? "partial" : "pending"
    });
    
    setNewItem({
      description: "",
      amount: 0,
      date: new Date().toISOString().split('T')[0],
      category: "other"
    });
  };
  
  const removeBillItem = (itemId: string) => {
    if (!bill) return;
    
    const updatedItems = bill.items.filter(item => item.id !== itemId);
    const total = calculateTotal(updatedItems);
    
    setBill({
      ...bill,
      items: updatedItems,
      totalAmount: total,
      status: bill.paidAmount >= total ? "paid" : bill.paidAmount > 0 ? "partial" : "pending"
    });
  };
  
  const handleAddPayment = () => {
    if (!bill || !paymentAmount) return;
    
    const newPaidAmount = bill.paidAmount + paymentAmount;
    const newStatus = newPaidAmount >= bill.totalAmount 
      ? "paid" 
      : newPaidAmount > 0 
        ? "partial" 
        : "pending";
    
    setBill({
      ...bill,
      paidAmount: newPaidAmount,
      status: newStatus
    });
    
    setPaymentAmount(0);
    
    toast({
      title: "Payment Added",
      description: `Payment of KES ${paymentAmount.toFixed(2)} has been recorded.`,
    });
  };
  
  const saveBill = async () => {
    if (!bill || !id) return;
    
    try {
      setSaving(true);
      await updateBill(id, bill);
      
      toast({
        title: "Bill Updated",
        description: "Hospital bill has been successfully updated.",
      });
      
      navigate(`/nurse/patients/${id}`);
    } catch (error) {
      console.error("Error saving bill:", error);
      toast({
        title: "Update Failed",
        description: "Could not update billing information. Please try again.",
        variant: "destructive",
      });
    } finally {
      setSaving(false);
    }
  };
  
  if (loading) {
    return (
      <AppShell>
        <div className="flex justify-center items-center min-h-[50vh]">
          <div className="h-12 w-12 border-4 border-t-primary border-r-transparent border-b-primary border-l-transparent rounded-full animate-spin"></div>
        </div>
      </AppShell>
    );
  }
  
  if (!patient) {
    return (
      <AppShell>
        <div className="text-center py-8">
          <h2 className="text-2xl font-semibold mb-2">Patient Not Found</h2>
          <p className="text-muted-foreground mb-4">The patient you're looking for doesn't exist or you don't have access.</p>
          <Button asChild>
            <a href="/nurse/patients">Return to Patient List</a>
          </Button>
        </div>
      </AppShell>
    );
  }
  
  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold">Hospital Bill</h1>
            <p className="text-muted-foreground">Manage hospital charges for {patient.name}</p>
          </div>
          
          <Button onClick={() => navigate(`/nurse/patients/${id}`)}>
            Back to Patient
          </Button>
        </div>
        
        {bill && (
          <>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle>Bill Summary</CardTitle>
                <CardDescription>
                  <div className="flex items-center space-x-2">
                    <span>Status:</span>
                    <Badge 
                      variant={
                        bill.status === 'paid' ? 'default' :
                        bill.status === 'partial' ? 'secondary' :
                        bill.status === 'overdue' ? 'destructive' : 'outline'
                      }
                      className={bill.status === 'paid' ? 'bg-green-500' : ''}
                    >
                      {bill.status.charAt(0).toUpperCase() + bill.status.slice(1)}
                    </Badge>
                  </div>
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 rounded-md bg-muted">
                    <div className="text-sm text-muted-foreground">Total Amount</div>
                    <div className="text-2xl font-bold">KES {bill.totalAmount.toFixed(0)}</div>
                  </div>
                  
                  <div className="p-4 rounded-md bg-muted">
                    <div className="text-sm text-muted-foreground">Paid Amount</div>
                    <div className="text-2xl font-bold">KES {bill.paidAmount.toFixed(0)}</div>
                  </div>
                  
                  <div className="p-4 rounded-md bg-muted">
                    <div className="text-sm text-muted-foreground">Due Date</div>
                    <div className="text-2xl font-bold">
                      {format(new Date(bill.dueDate), 'MMM d, yyyy')}
                    </div>
                  </div>
                </div>
                
                <div className="mt-6">
                  <h3 className="text-lg font-medium mb-2">Add Payment</h3>
                  <div className="flex flex-col md:flex-row items-end gap-4">
                    <div className="space-y-2 w-full md:flex-1">
                      <Label htmlFor="paymentAmount">Payment Amount (KES)</Label>
                      <Input
                        id="paymentAmount"
                        type="number"
                        min="0"
                        step="0.01"
                        value={paymentAmount || ''}
                        onChange={(e) => setPaymentAmount(parseFloat(e.target.value) || 0)}
                      />
                    </div>
                    <Button 
                      onClick={handleAddPayment} 
                      disabled={!paymentAmount}
                      className="w-full md:w-auto mb-[2px]"
                    >
                      Record Payment
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Bill Items</CardTitle>
                <CardDescription>Add or remove charges from this bill</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="space-y-2 md:col-span-2">
                      <Label htmlFor="description">Description</Label>
                      <Input
                        id="description"
                        name="description"
                        value={newItem.description}
                        onChange={handleInputChange}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="amount">Amount (KES)</Label>
                      <Input
                        id="amount"
                        name="amount"
                        type="number"
                        min="0"
                        step="0.01"
                        value={newItem.amount || ''}
                        onChange={handleInputChange}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="category">Category</Label>
                      <select
                        id="category"
                        name="category"
                        value={newItem.category}
                        onChange={handleInputChange}
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
                      >
                        <option value="room">Room</option>
                        <option value="medication">Medication</option>
                        <option value="procedure">Procedure</option>
                        <option value="consultation">Consultation</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    
                    <div className="space-y-2 md:col-span-3">
                      <Label htmlFor="date">Date</Label>
                      <Input
                        id="date"
                        name="date"
                        type="date"
                        value={newItem.date}
                        onChange={handleInputChange}
                      />
                    </div>
                    
                    <div className="flex items-end md:col-span-1">
                      <Button 
                        onClick={addBillItem}
                        disabled={!newItem.description || !newItem.amount}
                        className="w-full"
                      >
                        <Plus className="mr-1" /> Add Item
                      </Button>
                    </div>
                  </div>
                  
                  <Separator />
                  
                  <ScrollArea className="h-[300px]">
                    <div className="w-full">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Description</TableHead>
                            <TableHead>Category</TableHead>
                            <TableHead>Date</TableHead>
                            <TableHead className="text-right">Amount</TableHead>
                            <TableHead className="w-[50px]"></TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {bill.items.length === 0 ? (
                            <TableRow>
                              <TableCell colSpan={5} className="text-center py-6 text-muted-foreground">
                                No items added to this bill yet.
                              </TableCell>
                            </TableRow>
                          ) : (
                            bill.items.map((item) => (
                              <TableRow key={item.id}>
                                <TableCell>{item.description}</TableCell>
                                <TableCell className="capitalize">{item.category}</TableCell>
                                <TableCell>{format(new Date(item.date), 'MMM d, yyyy')}</TableCell>
                                <TableCell className="text-right font-medium">
                                  KES {item.amount.toFixed(0)}
                                </TableCell>
                                <TableCell>
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => removeBillItem(item.id)}
                                  >
                                    <Trash className="h-4 w-4" />
                                  </Button>
                                </TableCell>
                              </TableRow>
                            ))
                          )}
                          
                          <TableRow className="border-t-2">
                            <TableCell colSpan={3} className="text-right font-bold">
                              Total:
                            </TableCell>
                            <TableCell className="text-right font-bold">
                              KES {bill.totalAmount.toFixed(0)}
                            </TableCell>
                            <TableCell></TableCell>
                          </TableRow>
                        </TableBody>
                      </Table>
                    </div>
                  </ScrollArea>
                </div>
              </CardContent>
            </Card>
            
            <div className="flex justify-end gap-4 pb-6">
              <Button 
                variant="outline" 
                onClick={() => navigate(`/nurse/patients/${id}`)}
              >
                Cancel
              </Button>
              <Button onClick={saveBill} disabled={saving}>
                {saving ? "Saving..." : "Save Bill"}
              </Button>
            </div>
          </>
        )}
      </div>
    </AppShell>
  );
};

export default HospitalBill;
