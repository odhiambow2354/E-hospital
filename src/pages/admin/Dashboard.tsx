
import { AppShell } from "@/components/AppShell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Patient } from "@/types";
import { useEffect, useState } from "react";
import { getPatients, getAlerts } from "@/services/api";
import { Bar, BarChart, CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const AdminDashboard = () => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");
  
  useEffect(() => {
    const fetchData = async () => {
      try {
        const patientsData = await getPatients();
        setPatients(patientsData);
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, []);
  
  // Mock data for charts
  const admissionsData = [
    { month: 'Jan', admissions: 45 },
    { month: 'Feb', admissions: 52 },
    { month: 'Mar', admissions: 49 },
    { month: 'Apr', admissions: 63 },
    { month: 'May', admissions: 55 },
  ];
  
  const occupancyData = [
    { department: 'Cardiology', occupied: 85, available: 15 },
    { department: 'Pediatrics', occupied: 60, available: 40 },
    { department: 'Orthopedics', occupied: 75, available: 25 },
    { department: 'Neurology', occupied: 50, available: 50 },
    { department: 'Oncology', occupied: 90, available: 10 },
  ];
  
  // Calculate statistics
  const activePatients = patients.filter(p => p.isActive).length;
  const inactivePatients = patients.length - activePatients;
  
  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
          <p className="text-muted-foreground">Manage hospital systems and monitor patient statistics</p>
        </div>
        
        <div className="grid gap-4 grid-cols-1 md:grid-cols-3">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Total Patients</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{patients.length}</div>
              <p className="text-xs text-muted-foreground mt-1">Total registered patients</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Active Patients</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{activePatients}</div>
              <p className="text-xs text-muted-foreground mt-1">Currently admitted patients</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Discharged Patients</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{inactivePatients}</div>
              <p className="text-xs text-muted-foreground mt-1">Patients that have been discharged</p>
            </CardContent>
          </Card>
        </div>
        
        <Tabs defaultValue="overview" value={activeTab} onValueChange={setActiveTab}>
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="statistics">Statistics</TabsTrigger>
          </TabsList>
          <TabsContent value="overview" className="space-y-4">
            <Card className="col-span-4">
              <CardHeader>
                <CardTitle>Patient Admissions</CardTitle>
              </CardHeader>
              <CardContent className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={admissionsData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="admissions" stroke="#1A73E8" strokeWidth={2} activeDot={{ r: 8 }} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
            
            <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Department Occupancy</CardTitle>
                </CardHeader>
                <CardContent className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={occupancyData}
                      layout="vertical"
                      margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis type="number" />
                      <YAxis dataKey="department" type="category" width={100} />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="occupied" stackId="a" fill="#1A73E8" />
                      <Bar dataKey="available" stackId="a" fill="#E8F0FE" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Recent System Activity</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {loading ? (
                      <p>Loading activity...</p>
                    ) : (
                      <>
                        <div className="flex items-center gap-4 border-b pb-3">
                          <div className="rounded-full h-2 w-2 bg-green-500"></div>
                          <div>
                            <p className="text-sm">New patient registered</p>
                            <p className="text-xs text-muted-foreground">Today, 10:30 AM</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4 border-b pb-3">
                          <div className="rounded-full h-2 w-2 bg-yellow-500"></div>
                          <div>
                            <p className="text-sm">System maintenance scheduled</p>
                            <p className="text-xs text-muted-foreground">Tomorrow, 2:00 AM</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4 border-b pb-3">
                          <div className="rounded-full h-2 w-2 bg-blue-500"></div>
                          <div>
                            <p className="text-sm">Database backup completed</p>
                            <p className="text-xs text-muted-foreground">Yesterday, 11:45 PM</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="rounded-full h-2 w-2 bg-red-500"></div>
                          <div>
                            <p className="text-sm">Emergency alert triggered</p>
                            <p className="text-xs text-muted-foreground">Today, 8:15 AM</p>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
          <TabsContent value="statistics">
            <Card>
              <CardHeader>
                <CardTitle>Hospital Statistics</CardTitle>
              </CardHeader>
              <CardContent>
                <p>More detailed statistics will be implemented here.</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AppShell>
  );
};

export default AdminDashboard;
