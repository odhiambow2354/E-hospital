
export type UserRole = 'admin' | 'nurse' | 'kin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  roomNumber?: string;
  admissionDate: string;
  diagnosis?: string;
  nextOfKin?: {
    id: string;
    name: string;
    relationship: string;
    phone: string;
    email: string;
  };
  doctor?: {
    id: string;
    name: string;
    specialization: string;
  };
  isActive: boolean;
}

export interface VitalSigns {
  id: string;
  patientId: string;
  timestamp: string;
  temperature: number;
  bloodPressureSystolic: number;
  bloodPressureDiastolic: number;
  heartRate: number;
  bloodSugar?: number;
  respiratoryRate?: number;
  oxygenSaturation?: number;
  painLevel?: number;
}

export interface Treatment {
  id: string;
  patientId: string;
  timestamp: string;
  description: string;
  performedBy: string;
  type: 'medication' | 'procedure' | 'test' | 'other';
  status: 'scheduled' | 'in-progress' | 'completed' | 'cancelled';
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
  status: 'active' | 'discontinued' | 'completed';
}

export interface Investigation {
  id: string;
  patientId: string;
  type: 'blood-test' | 'x-ray' | 'mri' | 'ct-scan' | 'ultrasound' | 'other';
  orderedDate: string;
  scheduledDate?: string;
  status: 'ordered' | 'scheduled' | 'completed' | 'cancelled';
  results?: string;
  resultAvailableDate?: string;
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
  type: 'emergency' | 'reminder' | 'update';
  status: 'active' | 'acknowledged' | 'resolved';
  acknowledgedBy?: string;
  acknowledgedAt?: string;
}

export interface PatientStatus {
  id: string;
  patientId: string;
  timestamp: string;
  breathing: 'normal' | 'difficulty' | 'assisted';
  mobility: 'bedridden' | 'assisted' | 'independent';
  eating: 'normal' | 'assisted' | 'intravenous';
  consciousness: 'alert' | 'confused' | 'unconscious';
  notes?: string;
}
