
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { useEffect } from "react";

// Pages
import Index from "./pages/Index";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import Unauthorized from "./pages/Unauthorized";
import AdminDashboard from "./pages/admin/Dashboard";
import PatientList from "./pages/admin/PatientList";
import AddPatient from "./pages/admin/AddPatient";
import NursePatientList from "./pages/nurse/PatientList";
import PatientDetail from "./pages/nurse/PatientDetail";
import UpdatePatient from "./pages/nurse/UpdatePatient";
import HospitalBill from "./pages/nurse/HospitalBill";
import KinPatientView from "./pages/kin/PatientView";
import VideoCall from "./pages/VideoCall";
import NotFound from "./pages/NotFound";

// New Pages
import SuperAdminDashboard from "./pages/superadmin/Dashboard";
import AddHospital from "./pages/superadmin/AddHospital";
import FinanceBills from "./pages/finance/Bills";

// Nurse form pages
import VitalsFormPage from "./pages/nurse/VitalsFormPage";
import TreatmentFormPage from "./pages/nurse/TreatmentFormPage";
import MedicationFormPage from "./pages/nurse/MedicationFormPage";
import PatientStatusFormPage from "./pages/nurse/PatientStatusFormPage";
import InvestigationFormPage from "./pages/nurse/InvestigationFormPage";

// Components
import ProtectedRoute from "./components/ProtectedRoute";

const queryClient = new QueryClient();

// Register service worker for PWA functionality
const registerServiceWorker = async () => {
  if ('serviceWorker' in navigator) {
    try {
      await navigator.serviceWorker.register('/sw.js');
      console.log('Service worker registered');
    } catch (error) {
      console.error('Service worker registration failed:', error);
    }
  }
};

const App = () => {
  useEffect(() => {
    registerServiceWorker();
  }, []);
  
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AuthProvider>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Index />} />
              <Route path="/login" element={<Login />} />
              <Route path="/unauthorized" element={<Unauthorized />} />
              
              {/* Profile and Settings Routes (accessible to all authenticated users) */}
              <Route path="/profile" element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              } />
              <Route path="/settings" element={
                <ProtectedRoute>
                  <Settings />
                </ProtectedRoute>
              } />
              
              {/* Super Admin Routes */}
              <Route path="/superadmin/dashboard" element={
                <ProtectedRoute allowedRoles={['superadmin']}>
                  <SuperAdminDashboard />
                </ProtectedRoute>
              } />
              <Route path="/superadmin/hospitals/new" element={
                <ProtectedRoute allowedRoles={['superadmin']}>
                  <AddHospital />
                </ProtectedRoute>
              } />
              <Route path="/superadmin/hospitals/:id" element={
                <ProtectedRoute allowedRoles={['superadmin']}>
                  <AddHospital />
                </ProtectedRoute>
              } />
              <Route path="/superadmin/hospitals/:id/edit" element={
                <ProtectedRoute allowedRoles={['superadmin']}>
                  <AddHospital />
                </ProtectedRoute>
              } />
              
              {/* Admin Routes */}
              <Route path="/admin/dashboard" element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminDashboard />
                </ProtectedRoute>
              } />
              <Route path="/admin/patients" element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <PatientList />
                </ProtectedRoute>
              } />
              <Route path="/admin/patients/new" element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AddPatient />
                </ProtectedRoute>
              } />
              
              {/* Finance Routes */}
              <Route path="/finance/bills" element={
                <ProtectedRoute allowedRoles={['finance']}>
                  <FinanceBills />
                </ProtectedRoute>
              } />
              <Route path="/finance/bills/:id" element={
                <ProtectedRoute allowedRoles={['finance']}>
                  <HospitalBill />
                </ProtectedRoute>
              } />
              <Route path="/finance/bills/:id/payment" element={
                <ProtectedRoute allowedRoles={['finance']}>
                  <HospitalBill />
                </ProtectedRoute>
              } />
              
              {/* Nurse Routes */}
              <Route path="/nurse/patients" element={
                <ProtectedRoute allowedRoles={['nurse']}>
                  <NursePatientList />
                </ProtectedRoute>
              } />
              <Route path="/nurse/patients/:id" element={
                <ProtectedRoute allowedRoles={['nurse']}>
                  <PatientDetail />
                </ProtectedRoute>
              } />
              <Route path="/nurse/patients/:id/update" element={
                <ProtectedRoute allowedRoles={['nurse']}>
                  <UpdatePatient />
                </ProtectedRoute>
              } />
              <Route path="/nurse/patients/:id/vitals/new" element={
                <ProtectedRoute allowedRoles={['nurse']}>
                  <VitalsFormPage />
                </ProtectedRoute>
              } />
              <Route path="/nurse/patients/:id/treatment/new" element={
                <ProtectedRoute allowedRoles={['nurse']}>
                  <TreatmentFormPage />
                </ProtectedRoute>
              } />
              <Route path="/nurse/patients/:id/medication/new" element={
                <ProtectedRoute allowedRoles={['nurse']}>
                  <MedicationFormPage />
                </ProtectedRoute>
              } />
              <Route path="/nurse/patients/:id/status/new" element={
                <ProtectedRoute allowedRoles={['nurse']}>
                  <PatientStatusFormPage />
                </ProtectedRoute>
              } />
              <Route path="/nurse/patients/:id/investigation/new" element={
                <ProtectedRoute allowedRoles={['nurse']}>
                  <InvestigationFormPage />
                </ProtectedRoute>
              } />
              
              {/* Next of Kin Routes */}
              <Route path="/kin/patient" element={
                <ProtectedRoute allowedRoles={['kin']}>
                  <KinPatientView />
                </ProtectedRoute>
              } />
              
              {/* Shared Routes */}
              <Route path="/video-call/:id" element={
                <ProtectedRoute allowedRoles={['nurse', 'kin']}>
                  <VideoCall />
                </ProtectedRoute>
              } />
              
              {/* Catch-all Route */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </TooltipProvider>
        </AuthProvider>
      </BrowserRouter>
    </QueryClientProvider>
  );
};

export default App;
