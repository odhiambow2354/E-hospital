
import { AppShell } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/contexts/AuthContext";
import { Hospital } from "@/types";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { PlusIcon } from "lucide-react";

const SuperAdminDashboard = () => {
  const { user } = useAuth();
  const [hospitals, setHospitals] = useState<Hospital[]>([]);

  // Mock hospitals and load any superadmin added ones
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
    }
  ];

  // Load all hospitals including those added by superadmin
  useEffect(() => {
    try {
      const savedHospitals = localStorage.getItem("superadmin_hospitals");
      const superadminAddedHospitals = savedHospitals ? JSON.parse(savedHospitals) : [];
      setHospitals([...MOCK_HOSPITALS, ...superadminAddedHospitals]);
    } catch (error) {
      console.error("Error loading hospitals:", error);
      setHospitals(MOCK_HOSPITALS);
    }
  }, []);

  return (
    <AppShell>
      <div className="container mx-auto px-4 py-6">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold">Super Admin Dashboard</h1>
            <p className="text-gray-500 mt-1">Manage system-wide settings and hospitals</p>
          </div>
          <Button asChild>
            <Link to="/superadmin/hospitals/new">
              <PlusIcon className="h-4 w-4 mr-2" /> Add Hospital
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle>Hospitals</CardTitle>
              <CardDescription>Registered medical facilities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{hospitals.length}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle>Administrators</CardTitle>
              <CardDescription>Hospital admins</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">5</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle>System Usage</CardTitle>
              <CardDescription>Active users today</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">24</div>
            </CardContent>
          </Card>
        </div>

        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="p-4 border-b bg-gray-50">
            <h2 className="text-xl font-semibold">Registered Hospitals</h2>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-gray-700">
              <thead>
                <tr className="bg-gray-100">
                  <th className="py-3 px-4 text-left">Name</th>
                  <th className="py-3 px-4 text-left">Location</th>
                  <th className="py-3 px-4 text-left">Contact</th>
                  <th className="py-3 px-4 text-left">Email</th>
                  <th className="py-3 px-4 text-center">Status</th>
                </tr>
              </thead>
              <tbody>
                {hospitals.map((hospital) => (
                  <tr key={hospital.id} className="border-t">
                    <td className="py-3 px-4 font-medium">{hospital.name}</td>
                    <td className="py-3 px-4">{hospital.location}</td>
                    <td className="py-3 px-4">{hospital.contactNumber}</td>
                    <td className="py-3 px-4">{hospital.email}</td>
                    <td className="py-3 px-4 text-center">
                      {hospital.isActive ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          Active
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                          Inactive
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {hospitals.length === 0 && (
            <div className="p-8 text-center text-gray-500">
              No hospitals found. Add your first hospital.
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
};

export default SuperAdminDashboard;
