
import { useState, useEffect } from "react";
import { AppShell } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router-dom";
import { 
  Form, 
  FormControl, 
  FormField, 
  FormItem, 
  FormLabel, 
  FormMessage 
} from "@/components/ui/form";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Hospital } from "@/types";
import { useAuth } from "@/contexts/AuthContext";

// Relationship options
const relationshipOptions = [
  "Father",
  "Mother",
  "Son",
  "Daughter",
  "Brother",
  "Sister",
  "Spouse",
  "Grandparent",
  "Grandchild",
  "Uncle",
  "Aunt",
  "Cousin",
  "Friend",
  "Guardian",
  "Other"
];

// Mock hospitals data - We'll merge this with any superadmin added hospitals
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

// Additional superadmin added hospitals (In a real app, this would come from an API/database)
// We'll simulate by checking localStorage
const getSuperAdminAddedHospitals = (): Hospital[] => {
  try {
    const savedHospitals = localStorage.getItem("superadmin_hospitals");
    if (savedHospitals) {
      return JSON.parse(savedHospitals);
    }
  } catch (error) {
    console.error("Error loading hospitals from localStorage:", error);
  }
  return [];
};

// Form schema with validation
const formSchema = z.object({
  name: z.string().min(3, { message: "Name must be at least 3 characters" }),
  age: z.string().refine((val) => !isNaN(parseInt(val)) && parseInt(val) > 0 && parseInt(val) < 120, {
    message: "Age must be a valid number between 1 and 120"
  }),
  gender: z.enum(["Male", "Female", "Other"]),
  hospitalId: z.string().min(1, { message: "Hospital is required" }),
  roomNumber: z.string().optional(),
  diagnosis: z.string().optional(),
  // Validate Kenyan phone number format (e.g., +254XXXXXXXXX or 07XXXXXXXX)
  phoneNumber: z.string().regex(/^(\+254|0)[17]\d{8}$/, {
    message: "Enter a valid Kenyan phone number (e.g., 0712345678 or +254712345678)"
  }),
  email: z.string().email({ message: "Enter a valid email address" }),
  relationship: z.string().min(1, { message: "Next of kin relationship is required" }),
  kinName: z.string().min(3, { message: "Next of kin name must be at least 3 characters" }),
  // Ensure kin phone is different from patient phone
  kinPhone: z.string().regex(/^(\+254|0)[17]\d{8}$/, {
    message: "Enter a valid Kenyan phone number"
  }),
  // Ensure kin email is different from patient email
  kinEmail: z.string().email({ message: "Enter a valid email address" }).optional(),
  doctorName: z.string().min(3, { message: "Doctor name must be at least 3 characters" }),
  doctorSpecialization: z.string().min(3, { message: "Doctor specialization is required" }),
}).refine((data) => data.phoneNumber !== data.kinPhone, {
  message: "Next of kin phone number must be different from patient's phone number",
  path: ["kinPhone"],
}).refine((data) => {
  if (data.kinEmail && data.email) {
    return data.kinEmail !== data.email;
  }
  return true;
}, {
  message: "Next of kin email must be different from patient's email",
  path: ["kinEmail"],
});

type FormValues = z.infer<typeof formSchema>;

const AddPatient = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hospitals, setHospitals] = useState<Hospital[]>([]);
  const [selectedHospital, setSelectedHospital] = useState<Hospital | null>(null);
  const { user } = useAuth();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      age: "",
      gender: "Male",
      hospitalId: user?.hospitalId || "",
      roomNumber: "",
      diagnosis: "",
      phoneNumber: "",
      email: "",
      relationship: "",
      kinName: "",
      kinPhone: "",
      kinEmail: "",
      doctorName: "",
      doctorSpecialization: "",
    },
  });
  
  // Load all hospitals, combining mock and superadmin added ones
  useEffect(() => {
    const superadminHospitals = getSuperAdminAddedHospitals();
    const allHospitals = [...MOCK_HOSPITALS, ...superadminHospitals];
    setHospitals(allHospitals);
    
    // If user has a hospitalId, select that hospital
    if (user?.hospitalId) {
      const userHospital = allHospitals.find(h => h.id === user.hospitalId);
      if (userHospital) {
        setSelectedHospital(userHospital);
        form.setValue("hospitalId", userHospital.id);
      }
    }
  }, [user, form]);

  // When hospital selection changes, update the selected hospital
  useEffect(() => {
    const hospitalId = form.watch("hospitalId");
    const hospital = hospitals.find(h => h.id === hospitalId);
    if (hospital) {
      setSelectedHospital(hospital);
    }
  }, [form.watch("hospitalId"), hospitals]);

  const onSubmit = async (values: FormValues) => {
    setIsSubmitting(true);
    
    try {
      // In a real application, this would be an API call
      console.log("Patient data:", values);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast({
        title: "Patient Added",
        description: `${values.name} has been added successfully.`,
      });
      
      // Redirect to patient list
      navigate("/admin/patients");
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to add patient. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AppShell>
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold">Add New Patient</h1>
          <Button variant="outline" asChild>
            <Link to="/admin/patients">Cancel</Link>
          </Button>
        </div>

        <Card className="p-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="space-y-4">
                <h2 className="text-xl font-semibold">Hospital Information</h2>
                
                <FormField
                  control={form.control}
                  name="hospitalId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Hospital</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select hospital" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {hospitals.map((hospital) => (
                            <SelectItem key={hospital.id} value={hospital.id}>
                              {hospital.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {selectedHospital && (
                  <div className="bg-blue-50 p-4 rounded-lg space-y-2 text-sm">
                    <div><span className="font-semibold">Hospital:</span> {selectedHospital.name}</div>
                    <div><span className="font-semibold">Location:</span> {selectedHospital.location}</div>
                    <div><span className="font-semibold">Contact:</span> {selectedHospital.contactNumber}</div>
                    <div><span className="font-semibold">Email:</span> {selectedHospital.email}</div>
                    {selectedHospital.website && (
                      <div>
                        <span className="font-semibold">Website:</span>{" "}
                        <a href={selectedHospital.website} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                          {selectedHospital.website}
                        </a>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="space-y-4 pt-4 border-t">
                <h2 className="text-xl font-semibold">Patient Information</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name</FormLabel>
                        <FormControl>
                          <Input placeholder="John Doe" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="age"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Age</FormLabel>
                        <FormControl>
                          <Input placeholder="35" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="gender"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Gender</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select gender" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="Male">Male</SelectItem>
                            <SelectItem value="Female">Female</SelectItem>
                            <SelectItem value="Other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="roomNumber"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Room Number</FormLabel>
                        <FormControl>
                          <Input placeholder="A-101" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="diagnosis"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Initial Diagnosis</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Initial diagnosis details..." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="phoneNumber"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone Number</FormLabel>
                        <FormControl>
                          <Input placeholder="0712345678" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email Address</FormLabel>
                        <FormControl>
                          <Input placeholder="patient@example.com" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t">
                <h2 className="text-xl font-semibold">Next of Kin Information</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="kinName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Jane Doe" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="relationship"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Relationship</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select relationship" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {relationshipOptions.map((option) => (
                              <SelectItem key={option} value={option}>
                                {option}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="kinPhone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone Number</FormLabel>
                        <FormControl>
                          <Input placeholder="0712345678" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="kinEmail"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email Address (Optional)</FormLabel>
                        <FormControl>
                          <Input placeholder="nextofkin@example.com" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t">
                <h2 className="text-xl font-semibold">Primary Doctor</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="doctorName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Doctor's Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Dr. Smith" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="doctorSpecialization"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Specialization</FormLabel>
                        <FormControl>
                          <Input placeholder="Cardiology" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>

              <div className="flex justify-end pt-6">
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? "Adding Patient..." : "Add Patient"}
                </Button>
              </div>
            </form>
          </Form>
        </Card>
      </div>
    </AppShell>
  );
};

export default AddPatient;
