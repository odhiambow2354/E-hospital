
// Add this to the existing types/index.ts file
export type UserRole = 'admin' | 'nurse' | 'kin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  contactInfo?: string;
}

export interface Patient {
  id: string;
  name: string;
  age?: number;
  gender?: 'male' | 'female' | 'other';
  admissionDate: string;
  roomNumber?: string;
  diagnosis?: string;
  isActive: boolean;
  doctor?: Doctor;
  phoneNumber?: string;
  email?: string;
  nextOfKin?: {
    id?: string;
    name: string;
    relationship: string;
    phone: string;
    phoneNumber: string;
    email?: string;
  };
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  date: string;
  isRead: boolean;
  type: 'info' | 'success' | 'warning' | 'error';
  link?: string;
}

export interface VitalSigns {
  id: string;
  patientId: string;
  date?: string;
  timestamp: string;
  temperature?: number;
  bloodPressure?: string;
  bloodPressureSystolic?: number;
  bloodPressureDiastolic?: number;
  heartRate?: number;
  respiratoryRate?: number;
  oxygenSaturation?: number;
  bloodSugar?: number;
  painLevel?: number;
}

export interface Treatment {
  id: string;
  patientId: string;
  date?: string;
  timestamp: string;
  description: string;
  prescriptions?: string[];
  notes?: string;
  performedBy?: string;
  type?: 'medication' | 'procedure' | 'test' | 'other';
  status?: 'scheduled' | 'in-progress' | 'completed' | 'cancelled';
  results?: string;
}

export interface Medication {
  id: string;
  patientId: string;
  name: string;
  dosage: string;
  frequency: string;
  startDate: string;
  endDate?: string;
  instructions?: string;
  status: 'active' | 'completed' | 'discontinued';
}

export interface Investigation {
  id: string;
  patientId: string;
  type: string;
  orderedDate: string;
  scheduledDate?: string;
  status: 'ordered' | 'scheduled' | 'completed' | 'cancelled';
  results?: string;
  resultAvailableDate?: string;
}

export interface PatientStatus {
  id: string;
  patientId: string;
  timestamp: string;
  breathing: 'normal' | 'difficulty' | 'assisted';
  mobility: 'normal' | 'limited' | 'bedridden' | 'assisted';
  eating: 'normal' | 'limited' | 'assisted' | 'tube';
  consciousness: 'alert' | 'drowsy' | 'confused' | 'unconscious';
  notes?: string;
}

export interface Bill {
  id: string;
  patientId: string;
  totalAmount: number;
  paidAmount: number;
  dueDate: string;
  status: 'pending' | 'partial' | 'paid' | 'overdue';
  items: BillItem[];
}

export interface BillItem {
  id: string;
  description: string;
  amount: number;
  date: string;
  category: 'room' | 'medication' | 'procedure' | 'consultation' | 'other';
}

export interface Alert {
  id: string;
  patientId: string;
  timestamp: string;
  message: string;
  type: 'emergency' | 'reminder' | 'info';
  status: 'active' | 'acknowledged' | 'resolved';
  acknowledgedBy?: string;
  acknowledgedAt?: string;
}
