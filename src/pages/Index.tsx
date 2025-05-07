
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
        <div className="container mx-auto py-4 px-4 flex justify-between items-center">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">HealthLink</h1>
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
        <section className="container mx-auto px-4 py-12 md:py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold">Virtual Hospital Visits Made Simple</h2>
              <p className="text-xl text-gray-600">
                HealthLink connects patients, caregivers, and families for seamless healthcare communication.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                {isAuthenticated ? (
                  <Button size="lg" onClick={redirectToApp}>
                    Continue to Dashboard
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
            <div className="rounded-lg overflow-hidden shadow-xl">
              <img 
                src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=1000"
                alt="Healthcare professional with tablet" 
                className="w-full h-auto"
              />
            </div>
          </div>
        </section>
        
        <section className="container mx-auto px-4 py-16 bg-white rounded-lg shadow-md my-12">
          <h2 className="text-3xl font-bold text-center mb-12">Key Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <CardTitle>Real-Time Monitoring</CardTitle>
                <CardDescription>Stay informed on patient vitals and status updates</CardDescription>
              </CardHeader>
              <CardContent>
                <p>Access vital signs, treatment plans, and patient status in real time. HealthLink ensures everyone stays informed with the most up-to-date information.</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Video Consultations</CardTitle>
                <CardDescription>Connect with patients and healthcare providers remotely</CardDescription>
              </CardHeader>
              <CardContent>
                <p>High-quality video calls allow family members to speak with patients and healthcare professionals, reducing the need for in-person visits while maintaining connection.</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Secure Accessibility</CardTitle>
                <CardDescription>Access patient information securely from anywhere</CardDescription>
              </CardHeader>
              <CardContent>
                <p>Our PWA technology allows for secure access across devices with offline capabilities, ensuring you're always connected to critical information.</p>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
      
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">HealthLink</h3>
              <p className="text-gray-300">
                Connecting healthcare professionals and families for better patient outcomes.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-300 hover:text-white">About Us</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white">Features</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white">Contact</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white">Privacy Policy</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">Contact Us</h3>
              <p className="text-gray-300">
                123 Medical Drive<br />
                Healthcare City, MD 20814<br />
                support@healthlink-example.com<br />
                (123) 456-7890
              </p>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-500">
            <p>&copy; {new Date().getFullYear()} HealthLink. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
