
import { AppShell } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/components/ui/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { Hospital } from "@/types";
import { Edit, Plus, Trash, Building } from "lucide-react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

// Mock hospital data
const MOCK_HOSPITALS: Hospital[] = [
  {
    id: "hosp-001",
    name: "Kisumu Specialist Hospital",
    location: "Kisumu City",
    contactNumber: "+254712345678",
    email: "info@kisumuspecialist.com",
    website: "https://kisumuspecialist.com",
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: "hosp-002",
    name: "Kenyatta National Hospital",
    location: "Nairobi",
    contactNumber: "+254723456789",
    email: "info@knh.com",
    website: "https://knh.org",
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: "hosp-003",
    name: "Nairobi Hospital",
    location: "Nairobi",
    contactNumber: "+254734567890",
    email: "info@nairobihospital.com",
    website: "https://nairobihospital.com",
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: "hosp-004",
    name: "Aga Khan Hospital",
    location: "Mombasa",
    contactNumber: "+254745678901",
    email: "info@agakhan.com",
    website: "https://agakhan.org",
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: "hosp-005",
    name: "Moi Teaching & Referral Hospital",
    location: "Eldoret",
    contactNumber: "+254756789012",
    email: "info@mtrh.com",
    website: "https://mtrh.go.ke",
    isActive: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

interface HospitalFormData {
  id?: string;
  name: string;
  location: string;
  contactNumber: string;
  email: string;
  website: string;
}

const SuperAdminDashboard = () => {
  const { user } = useAuth();
  const [hospitals, setHospitals] = useState<Hospital[]>(MOCK_HOSPITALS);
  const [activeTab, setActiveTab] = useState("overview");
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [currentHospital, setCurrentHospital] = useState<HospitalFormData>({
    name: "",
    location: "",
    contactNumber: "",
    email: "",
    website: ""
  });
  const { toast } = useToast();
  const navigate = useNavigate();
  
  // Statistics
  const activeHospitals = hospitals.filter(h => h.isActive).length;
  const inactiveHospitals = hospitals.length - activeHospitals;
  const totalAdmins = 12; // Mock data
  const totalPatients = 567; // Mock data
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCurrentHospital(prev => ({ ...prev, [name]: value }));
  };
  
  const saveHospital = () => {
    if (!currentHospital.name || !currentHospital.location || !currentHospital.contactNumber || !currentHospital.email) {
      toast({
        title: "Missing Information",
        description: "Please fill all required fields",
        variant: "destructive",
      });
      return;
    }
    
    if (showEditDialog) {
      // Edit existing hospital
      setHospitals(hospitals.map(hospital => 
        hospital.id === currentHospital.id
          ? {
              ...hospital,
              name: currentHospital.name,
              location: currentHospital.location,
              contactNumber: currentHospital.contactNumber,
              email: currentHospital.email,
              website: currentHospital.website,
              updatedAt: new Date().toISOString(),
            }
          : hospital
      ));
      
      toast({
        title: "Hospital Updated",
        description: `${currentHospital.name} has been successfully updated.`,
      });
      setShowEditDialog(false);
    } else {
      // Add new hospital
      const newHospital: Hospital = {
        id: `hosp-${Date.now().toString()}`,
        name: currentHospital.name,
        location: currentHospital.location,
        contactNumber: currentHospital.contactNumber,
        email: currentHospital.email,
        website: currentHospital.website || "",
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      
      setHospitals([newHospital, ...hospitals]);
      toast({
        title: "Hospital Added",
        description: `${currentHospital.name} has been successfully added.`,
      });
      setShowAddDialog(false);
    }
    
    // Reset form
    setCurrentHospital({
      name: "",
      location: "",
      contactNumber: "",
      email: "",
      website: ""
    });
  };
  
  const handleEdit = (hospital: Hospital) => {
    setCurrentHospital({
      id: hospital.id,
      name: hospital.name,
      location: hospital.location,
      contactNumber: hospital.contactNumber,
      email: hospital.email,
      website: hospital.website || "",
    });
    setShowEditDialog(true);
  };
  
  const handleDelete = (id: string) => {
    const hospitalToDelete = hospitals.find(h => h.id === id);
    if (hospitalToDelete) {
      setHospitals(hospitals.filter(hospital => hospital.id !== id));
      toast({
        title: "Hospital Removed",
        description: `${hospitalToDelete.name} has been removed from the system.`,
      });
    }
  };
  
  const toggleHospitalStatus = (id: string) => {
    setHospitals(hospitals.map(hospital => 
      hospital.id === id
        ? { ...hospital, isActive: !hospital.isActive }
        : hospital
    ));
    
    const hospital = hospitals.find(h => h.id === id);
    if (hospital) {
      toast({
        title: hospital.isActive ? "Hospital Deactivated" : "Hospital Activated",
        description: `${hospital.name} has been ${hospital.isActive ? "deactivated" : "activated"}.`,
      });
    }
  };
  
  return (
    <AppShell>
      <div className="space-y-4 md:space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold mb-1 md:mb-2">Super Admin Dashboard</h1>
            <p className="text-sm md:text-base text-muted-foreground">Manage all hospitals in the system</p>
          </div>
          
          <Button onClick={() => {
            setCurrentHospital({
              name: "",
              location: "",
              contactNumber: "",
              email: "",
              website: ""
            });
            setShowAddDialog(true);
          }} size="sm" className="md:w-auto w-full">
            <Plus className="h-4 w-4 mr-1" /> Add Hospital
          </Button>
        </div>
        
        <div className="grid gap-3 md:gap-4 grid-cols-2 md:grid-cols-4">
          <Card>
            <CardHeader className="pb-1 md:pb-2">
              <CardTitle className="text-xs md:text-sm font-medium">Total Hospitals</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-xl md:text-3xl font-bold">{hospitals.length}</div>
              <p className="text-xs text-muted-foreground mt-1">Registered facilities</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-1 md:pb-2">
              <CardTitle className="text-xs md:text-sm font-medium">Active Hospitals</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-xl md:text-3xl font-bold">{activeHospitals}</div>
              <p className="text-xs text-muted-foreground mt-1">Operational</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-1 md:pb-2">
              <CardTitle className="text-xs md:text-sm font-medium">Hospital Admins</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-xl md:text-3xl font-bold">{totalAdmins}</div>
              <p className="text-xs text-muted-foreground mt-1">Registered users</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-1 md:pb-2">
              <CardTitle className="text-xs md:text-sm font-medium">Total Patients</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-xl md:text-3xl font-bold">{totalPatients}</div>
              <p className="text-xs text-muted-foreground mt-1">Across all hospitals</p>
            </CardContent>
          </Card>
        </div>
        
        <Tabs defaultValue="overview" value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-2">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="hospitals">Hospitals</TabsTrigger>
            <TabsTrigger value="users">System Users</TabsTrigger>
          </TabsList>
          <TabsContent value="overview">
            <Card>
              <CardHeader>
                <CardTitle>System Overview</CardTitle>
                <CardDescription>Key performance metrics of all hospitals</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-sm font-medium mb-2">Recent Activities</h3>
                    <div className="space-y-3 md:space-y-4">
                      <div className="flex items-center gap-2 md:gap-4 border-b pb-2 md:pb-3">
                        <div className="rounded-full h-2 w-2 bg-green-500"></div>
                        <div>
                          <p className="text-xs md:text-sm">New hospital registered</p>
                          <p className="text-xs text-muted-foreground">Today, 10:30 AM</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 md:gap-4 border-b pb-2 md:pb-3">
                        <div className="rounded-full h-2 w-2 bg-yellow-500"></div>
                        <div>
                          <p className="text-xs md:text-sm">System maintenance scheduled</p>
                          <p className="text-xs text-muted-foreground">Tomorrow</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 md:gap-4 border-b pb-2 md:pb-3">
                        <div className="rounded-full h-2 w-2 bg-blue-500"></div>
                        <div>
                          <p className="text-xs md:text-sm">Database backup completed</p>
                          <p className="text-xs text-muted-foreground">Yesterday</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-sm font-medium mb-2">Top Performing Hospitals</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs">Kenyatta National Hospital</span>
                        <Badge>85% Satisfaction</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs">Nairobi Hospital</span>
                        <Badge>82% Satisfaction</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs">Aga Khan Hospital</span>
                        <Badge>80% Satisfaction</Badge>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="hospitals">
            <Card>
              <CardHeader>
                <CardTitle>Registered Hospitals</CardTitle>
                <CardDescription>Manage all hospitals in the system</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm border-collapse">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-2">Hospital Name</th>
                        <th className="text-left py-3 px-2 hidden md:table-cell">Location</th>
                        <th className="text-left py-3 px-2 hidden md:table-cell">Contact</th>
                        <th className="text-center py-3 px-2">Status</th>
                        <th className="text-right py-3 px-2">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {hospitals.map((hospital) => (
                        <tr key={hospital.id} className="border-b">
                          <td className="py-3 px-2">
                            <div className="flex items-center gap-2">
                              <Building className="h-4 w-4 text-primary" />
                              <span className="font-medium">{hospital.name}</span>
                            </div>
                          </td>
                          <td className="py-3 px-2 hidden md:table-cell">{hospital.location}</td>
                          <td className="py-3 px-2 hidden md:table-cell">{hospital.contactNumber}</td>
                          <td className="py-3 px-2 text-center">
                            <Badge variant={hospital.isActive ? "outline" : "destructive"} className="whitespace-nowrap">
                              {hospital.isActive ? 'Active' : 'Inactive'}
                            </Badge>
                          </td>
                          <td className="py-3 px-2 text-right">
                            <div className="flex justify-end gap-1">
                              <Button 
                                size="sm" 
                                variant="ghost" 
                                className="h-8 w-8 p-0" 
                                onClick={() => handleEdit(hospital)}
                              >
                                <Edit className="h-4 w-4" />
                                <span className="sr-only">Edit</span>
                              </Button>
                              <Button 
                                size="sm" 
                                variant="ghost" 
                                className="h-8 w-8 p-0" 
                                onClick={() => toggleHospitalStatus(hospital.id)}
                              >
                                <Badge variant={hospital.isActive ? "destructive" : "outline"} className="h-6 w-6 rounded-full p-0 flex items-center justify-center">
                                  {hospital.isActive ? '-' : '+'}
                                </Badge>
                                <span className="sr-only">{hospital.isActive ? 'Deactivate' : 'Activate'}</span>
                              </Button>
                              <Button 
                                size="sm" 
                                variant="ghost" 
                                className="h-8 w-8 p-0" 
                                onClick={() => handleDelete(hospital.id)}
                              >
                                <Trash className="h-4 w-4 text-red-500" />
                                <span className="sr-only">Delete</span>
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="users">
            <Card>
              <CardHeader>
                <CardTitle>System Users</CardTitle>
                <CardDescription>Manage all users across the platform</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-center py-8 text-muted-foreground">User management features will be added in the next update.</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
        
        {/* Dialog for Adding Hospital */}
        <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Add New Hospital</DialogTitle>
              <DialogDescription>
                Enter the details for the new hospital to be added to the system.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-1 gap-2">
                <Label htmlFor="name">Hospital Name*</Label>
                <Input
                  id="name"
                  name="name"
                  value={currentHospital.name}
                  onChange={handleInputChange}
                  placeholder="Enter hospital name"
                />
              </div>
              <div className="grid grid-cols-1 gap-2">
                <Label htmlFor="location">Location*</Label>
                <Input
                  id="location"
                  name="location"
                  value={currentHospital.location}
                  onChange={handleInputChange}
                  placeholder="City, Region"
                />
              </div>
              <div className="grid grid-cols-1 gap-2">
                <Label htmlFor="contactNumber">Contact Number*</Label>
                <Input
                  id="contactNumber"
                  name="contactNumber"
                  value={currentHospital.contactNumber}
                  onChange={handleInputChange}
                  placeholder="+254 7XX XXX XXX"
                />
              </div>
              <div className="grid grid-cols-1 gap-2">
                <Label htmlFor="email">Email Address*</Label>
                <Input
                  id="email"
                  name="email"
                  value={currentHospital.email}
                  onChange={handleInputChange}
                  placeholder="info@hospital.com"
                />
              </div>
              <div className="grid grid-cols-1 gap-2">
                <Label htmlFor="website">Website</Label>
                <Input
                  id="website"
                  name="website"
                  value={currentHospital.website}
                  onChange={handleInputChange}
                  placeholder="https://www.hospital.com"
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setShowAddDialog(false)}>Cancel</Button>
              <Button onClick={saveHospital}>Add Hospital</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
        
        {/* Dialog for Editing Hospital */}
        <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Edit Hospital</DialogTitle>
              <DialogDescription>
                Update the details for this hospital.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-1 gap-2">
                <Label htmlFor="edit-name">Hospital Name*</Label>
                <Input
                  id="edit-name"
                  name="name"
                  value={currentHospital.name}
                  onChange={handleInputChange}
                />
              </div>
              <div className="grid grid-cols-1 gap-2">
                <Label htmlFor="edit-location">Location*</Label>
                <Input
                  id="edit-location"
                  name="location"
                  value={currentHospital.location}
                  onChange={handleInputChange}
                />
              </div>
              <div className="grid grid-cols-1 gap-2">
                <Label htmlFor="edit-contactNumber">Contact Number*</Label>
                <Input
                  id="edit-contactNumber"
                  name="contactNumber"
                  value={currentHospital.contactNumber}
                  onChange={handleInputChange}
                />
              </div>
              <div className="grid grid-cols-1 gap-2">
                <Label htmlFor="edit-email">Email Address*</Label>
                <Input
                  id="edit-email"
                  name="email"
                  value={currentHospital.email}
                  onChange={handleInputChange}
                />
              </div>
              <div className="grid grid-cols-1 gap-2">
                <Label htmlFor="edit-website">Website</Label>
                <Input
                  id="edit-website"
                  name="website"
                  value={currentHospital.website}
                  onChange={handleInputChange}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setShowEditDialog(false)}>Cancel</Button>
              <Button onClick={saveHospital}>Save Changes</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </AppShell>
  );
};

export default SuperAdminDashboard;
