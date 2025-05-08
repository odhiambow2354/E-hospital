
import { AppShell } from "@/components/AppShell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Patient } from "@/types";
import { useEffect, useState } from "react";
import { getPatients, getAlerts } from "@/services/api";
import { Bar, BarChart, CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useIsMobile } from "@/hooks/use-mobile";

const AdminDashboard = () => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");
  const isMobile = useIsMobile();
  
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
      <div className="space-y-4 md:space-y-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold mb-1 md:mb-2">Dashboard</h1>
          <p className="text-sm md:text-base text-muted-foreground">Hospital statistics overview</p>
        </div>
        
        <div className="grid gap-3 md:gap-4 grid-cols-2 md:grid-cols-3">
          <Card>
            <CardHeader className="pb-1 md:pb-2">
              <CardTitle className="text-xs md:text-sm font-medium">Patients</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-xl md:text-3xl font-bold">{patients.length}</div>
              <p className="text-xs text-muted-foreground mt-1">Total</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-1 md:pb-2">
              <CardTitle className="text-xs md:text-sm font-medium">Active</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-xl md:text-3xl font-bold">{activePatients}</div>
              <p className="text-xs text-muted-foreground mt-1">Current</p>
            </CardContent>
          </Card>
          <Card className="col-span-2 md:col-span-1">
            <CardHeader className="pb-1 md:pb-2">
              <CardTitle className="text-xs md:text-sm font-medium">Discharged</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-xl md:text-3xl font-bold">{inactivePatients}</div>
              <p className="text-xs text-muted-foreground mt-1">Past patients</p>
            </CardContent>
          </Card>
        </div>
        
        <Tabs defaultValue="overview" value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-2">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="statistics">Statistics</TabsTrigger>
          </TabsList>
          <TabsContent value="overview" className="space-y-4">
            {!isMobile && (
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
            )}
            
            <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
              {!isMobile && (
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
              )}
              
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm md:text-base">Recent Activity</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 md:space-y-4">
                    {loading ? (
                      <p>Loading...</p>
                    ) : (
                      <>
                        <div className="flex items-center gap-2 md:gap-4 border-b pb-2 md:pb-3">
                          <div className="rounded-full h-2 w-2 bg-green-500"></div>
                          <div>
                            <p className="text-xs md:text-sm">New patient registered</p>
                            <p className="text-xs text-muted-foreground">Today, 10:30 AM</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 md:gap-4 border-b pb-2 md:pb-3">
                          <div className="rounded-full h-2 w-2 bg-yellow-500"></div>
                          <div>
                            <p className="text-xs md:text-sm">Maintenance scheduled</p>
                            <p className="text-xs text-muted-foreground">Tomorrow</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 md:gap-4 border-b pb-2 md:pb-3">
                          <div className="rounded-full h-2 w-2 bg-blue-500"></div>
                          <div>
                            <p className="text-xs md:text-sm">Backup completed</p>
                            <p className="text-xs text-muted-foreground">Yesterday</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 md:gap-4">
                          <div className="rounded-full h-2 w-2 bg-red-500"></div>
                          <div>
                            <p className="text-xs md:text-sm">Emergency alert</p>
                            <p className="text-xs text-muted-foreground">Today</p>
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
                <p className="text-sm md:text-base">Detailed statistics will appear here.</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
        
        {/* Updated footer with horizontal links */}
        <div className="mt-6">
          <div className="flex flex-wrap gap-3 justify-center border-t pt-4">
            <a href="#" className="text-xs text-muted-foreground hover:text-primary">Terms of Service</a>
            <a href="#" className="text-xs text-muted-foreground hover:text-primary">Privacy Policy</a>
            <a href="#" className="text-xs text-muted-foreground hover:text-primary">Contact Support</a>
            <a href="#" className="text-xs text-muted-foreground hover:text-primary">Documentation</a>
          </div>
          <p className="text-center text-xs text-muted-foreground mt-2">© 2025 HealthLink. All rights reserved.</p>
        </div>
      </div>
    </AppShell>
  );
};

export default AdminDashboard;
