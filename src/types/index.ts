
// User roles
export type UserRole = 'admin' | 'nurse' | 'kin' | 'finance' | 'superadmin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  hospitalId?: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  contactInfo?: string;
  createdAt: string;
  updatedAt: string;
}

export interface NextOfKin {
  id: string;
  patientId: string;
  name: string;
  relationship: string;
  phone: string;
  phoneNumber: string;
  contactNumber?: string;
  email?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Hospital {
  id: string;
  name: string;
  location: string;
  contactNumber: string;
  email: string;
  website?: string;
  logoUrl?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Patient {
  id: string;
  name: string;
  age?: number;
  gender: "Male" | "Female" | "Other";
  hospitalId: string;
  admissionDate: string;
  dischargeDate?: string;
  roomNumber?: string;
  diagnosis?: string;
  status: "Stable" | "Critical" | "Improving" | "Deteriorating" | "Discharged";
  isActive: boolean;
  doctor?: Doctor;
  address?: string;
  email?: string;
  contactNumber?: string;
  dateOfBirth: string;
  nextOfKin?: NextOfKin;
  createdAt: string;
  updatedAt: string;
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
  createdAt: string;
  updatedAt: string;
}

export interface PatientStatusRecord {
  id: string;
  patientId: string;
  timestamp: string;
  breathing: 'normal' | 'difficulty' | 'assisted';
  mobility: 'normal' | 'limited' | 'bedridden' | 'assisted';
  eating: 'normal' | 'limited' | 'assisted' | 'tube';
  consciousness: 'alert' | 'confused' | 'drowsy' | 'unconscious';
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export type PatientStatus = PatientStatusRecord;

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
  createdAt: string;
  updatedAt: string;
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
  createdAt: string;
  updatedAt: string;
}

export interface Investigation {
  id: string;
  patientId: string;
  type: string;
  date?: string;
  orderedDate: string;
  scheduledDate?: string;
  status: 'ordered' | 'scheduled' | 'completed' | 'cancelled';
  result?: string;
  results?: string;
  resultAvailableDate?: string;
  createdAt: string;
  updatedAt: string;
}

// Adding the missing Bill and BillItem interfaces
export interface BillItem {
  id: string;
  description: string;
  amount: number;
  date: string;
  category: 'room' | 'medication' | 'procedure' | 'consultation' | 'other';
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

// Adding the Alert interface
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
