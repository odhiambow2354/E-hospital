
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
    name: string;
    relationship: string;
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
  date: string;
  temperature?: number;
  bloodPressure?: string;
  heartRate?: number;
  respiratoryRate?: number;
  oxygenSaturation?: number;
  bloodSugar?: number;
}

export interface Treatment {
  id: string;
  patientId: string;
  date: string;
  description: string;
  prescriptions?: string[];
  notes?: string;
  performedBy?: string;
}
