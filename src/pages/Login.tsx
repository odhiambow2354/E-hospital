
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useLocation, Navigate } from "react-router-dom";

// Mock hospitals data for next of kin email matching
const HOSPITAL_MAP = {
  'knh.com': "Kenyatta National Hospital",
  'nairobi.com': "Nairobi Hospital",
  'aga.com': "Aga Khan Hospital",
  'kisumu.com': "Kisumu Specialist Hospital",
  'eldoret.com': "Eldoret Referral Hospital",
  'mombasa.com': "Mombasa General Hospital",
};

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hospitalName, setHospitalName] = useState("Kisumu Specialist");
  const { isAuthenticated, login, user } = useAuth();
  const location = useLocation();
  
  // Remove "from" to avoid redirect overrides
  // We'll let AuthContext handle the proper redirect based on role

  useEffect(() => {
    // If email looks like it belongs to a kin based on domain, update hospital name
    if (email.includes('@')) {
      const domain = email.split('@')[1];
      
      // Check if this domain is in our hospital map
      for (const [hospitalDomain, name] of Object.entries(HOSPITAL_MAP)) {
        if (domain.includes(hospitalDomain)) {
          setHospitalName(name);
          break;
        }
      }
      
      // Special case for the demo credentials shown on the form
      if (email === "family@knh.com") {
        setHospitalName("Kenyatta National Hospital");
      }
    }
  }, [email]);

  // If user is already authenticated, redirect based on role
  if (isAuthenticated && user) {
    const routes: Record<string, string> = {
      superadmin: "/superadmin/dashboard",
      admin: "/admin/dashboard",
      nurse: "/nurse/patients",
      kin: "/kin/patient",
      finance: "/finance/bills",
    };
    return <Navigate to={routes[user.role]} replace />;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    
    setIsSubmitting(true);
    try {
      await login(email, password);
      // Login function in AuthContext now handles navigation
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-50 p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-2">Welcome to</h1>
          <p className="text-gray-600 text-xl font-semibold">{hospitalName} Virtual Portal</p>
        </div>
        
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Sign In</CardTitle>
            <CardDescription>
              Enter your credentials to access the platform
            </CardDescription>
          </CardHeader>
          <form onSubmit={handleSubmit}>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your.email@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              
              {/* Sample login credentials for demo */}
              <div className="rounded-lg bg-blue-50 p-3 text-sm">
                <h3 className="font-medium text-primary mb-1">Demo Accounts:</h3>
                <ul className="space-y-1 text-gray-700 text-xs">
                  <li>SuperAdmin: superadmin@system.com (password: superadmin123)</li>
                  <li>Admin: admin@hospital.com (password: admin123)</li>
                  <li>Nurse: nurse@hospital.com (password: nurse123)</li>
                  <li>Family: family@knh.com (password: family123)</li>
                  <li>Finance: finance@hospital.com (password: finance123)</li>
                </ul>
              </div>
            </CardContent>
            <CardFooter>
              <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? "Signing in..." : "Sign in"}
              </Button>
            </CardFooter>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default Login;
