
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/contexts/AuthContext";
import { Link, useNavigate } from "react-router-dom";

const Index = () => {
  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();

  // Determine where to redirect based on user role
  const redirectToApp = () => {
    if (!user) return navigate('/login');
    
    switch (user.role) {
      case 'admin':
        navigate('/admin/dashboard');
        break;
      case 'nurse':
        navigate('/nurse/patients');
        break;
      case 'kin':
        navigate('/kin/patient');
        break;
      default:
        navigate('/login');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      <header className="bg-white shadow-sm">
        <div className="container mx-auto py-3 md:py-4 px-3 md:px-4 flex justify-between items-center">
          <div className="flex items-center">
            <h1 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">HealthLink</h1>
          </div>
          <div>
            {isAuthenticated ? (
              <Button onClick={redirectToApp}>Go to App</Button>
            ) : (
              <Button asChild>
                <Link to="/login">Sign In</Link>
              </Button>
            )}
          </div>
        </div>
      </header>
      
      <main>
        <section className="container mx-auto px-3 md:px-4 py-8 md:py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="space-y-4 md:space-y-6">
              <h2 className="text-3xl md:text-5xl font-bold">Virtual Hospital Visits Made Simple</h2>
              <p className="text-base md:text-xl text-gray-600">
                Connect patients, caregivers, and families seamlessly.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
                {isAuthenticated ? (
                  <Button size="lg" onClick={redirectToApp}>
                    Dashboard
                  </Button>
                ) : (
                  <Button size="lg" asChild>
                    <Link to="/login">Get Started</Link>
                  </Button>
                )}
                <Button variant="outline" size="lg">
                  Learn More
                </Button>
              </div>
            </div>
            <div className="rounded-lg overflow-hidden shadow-xl hidden md:block">
              <img 
                src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=1000"
                alt="Healthcare professional" 
                className="w-full h-auto"
              />
            </div>
          </div>
        </section>
        
        <section className="container mx-auto px-3 md:px-4 py-8 md:py-16 bg-white rounded-lg shadow-md my-6 md:my-12">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-6 md:mb-12">Key Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <Card>
              <CardHeader>
                <CardTitle>Real-Time Monitoring</CardTitle>
                <CardDescription>Stay informed on patient status</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm md:text-base">Access vitals and treatment plans in real time. Everyone stays informed with updated information.</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Video Consultations</CardTitle>
                <CardDescription>Connect remotely</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm md:text-base">Quality video calls with patients and healthcare staff, reducing need for in-person visits.</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Secure Access</CardTitle>
                <CardDescription>Patient info anywhere</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm md:text-base">Secure access across devices with offline capabilities, ensuring connection to critical information.</p>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
      
      <footer className="bg-gray-900 text-white py-8 md:py-12">
        <div className="container mx-auto px-3 md:px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <div>
              <h3 className="text-lg md:text-xl font-bold mb-3 md:mb-4">KisumuSpecialist</h3>
              <p className="text-sm md:text-base text-gray-300">
                Connecting healthcare and families for better outcomes.
              </p>
            </div>
            <div>
              <h3 className="text-lg md:text-xl font-bold mb-3 md:mb-4">Links</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-sm md:text-base text-gray-300 hover:text-white">About</a></li>
                <li><a href="#" className="text-sm md:text-base text-gray-300 hover:text-white">Features</a></li>
                <li><a href="#" className="text-sm md:text-base text-gray-300 hover:text-white">Contact</a></li>
                <li><a href="#" className="text-sm md:text-base text-gray-300 hover:text-white">Privacy</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg md:text-xl font-bold mb-3 md:mb-4">Contact</h3>
              <p className="text-sm md:text-base text-gray-300">
                Kisumu Specialist Hospital<br />
                Kisumu City, MD 20814<br />
                support@kisumuspecialist.com<br />
                (+2547) 456-78900
              </p>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-6 md:mt-8 pt-6 md:pt-8 text-center text-gray-500">
            <p className="text-sm">&copy; {new Date().getFullYear()} HealthLink. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
