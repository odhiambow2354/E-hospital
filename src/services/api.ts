
import { Patient, VitalSigns, Treatment, Medication, Investigation, Bill, Alert, PatientStatus } from '@/types';

// Mock data for frontend development
const MOCK_PATIENTS: Patient[] = [
  {
    id: '1',
    name: 'John Doe',
    age: 40,
    gender: 'Male', // Fixed case
    hospitalId: '1',
    roomNumber: '301',
    admissionDate: '2025-04-12',
    diagnosis: 'Pneumonia',
    nextOfKin: {
      id: '101',
      patientId: '1', // Added missing required field
      name: 'Jane Doe',
      relationship: 'Wife',
      phone: '+254777777777',
      phoneNumber: '555-123-4567',
      email: 'family@example.com',
      createdAt: '2025-04-12T00:00:00', // Added missing required field
      updatedAt: '2025-04-12T00:00:00'  // Added missing required field
    },
    doctor: {
      id: '201',
      name: 'Dr. Sarah Job',
      specialization: 'Pulmonology',
      createdAt: '2025-01-01T00:00:00', // Added missing required field
      updatedAt: '2025-01-01T00:00:00'  // Added missing required field
    },
    status: 'Stable',
    isActive: true,
    dateOfBirth: '1985-05-10',
    createdAt: '2025-04-12T00:00:00',
    updatedAt: '2025-04-12T00:00:00'
  },
  {
    id: '2',
    name: 'Mary Makau',
    age: 67,
    gender: 'Female', // Fixed case
    hospitalId: '1',
    roomNumber: '205',
    admissionDate: '2025-05-03',
    diagnosis: 'Hip fracture',
    doctor: {
      id: '202',
      name: 'Dr. Robert Moseti',
      specialization: 'Orthopedics',
      createdAt: '2025-01-01T00:00:00', // Added missing required field
      updatedAt: '2025-01-01T00:00:00'  // Added missing required field
    },
    status: 'Stable',
    isActive: true,
    dateOfBirth: '1958-02-15',
    createdAt: '2025-05-03T00:00:00',
    updatedAt: '2025-05-03T00:00:00'
  },
  {
    id: '3',
    name: 'David Maina',
    age: 32,
    gender: 'Male', // Fixed case
    hospitalId: '1',
    roomNumber: '118',
    admissionDate: '2025-05-10',
    diagnosis: 'Appendicitis',
    doctor: {
      id: '203',
      name: 'Dr. Emily Gor',
      specialization: 'General Surgery',
      createdAt: '2025-01-01T00:00:00', // Added missing required field
      updatedAt: '2025-01-01T00:00:00'  // Added missing required field
    },
    status: 'Improving',
    isActive: false,
    dateOfBirth: '1993-08-22',
    createdAt: '2025-05-10T00:00:00',
    updatedAt: '2025-05-10T00:00:00'
  }
];

const MOCK_VITALS: Record<string, VitalSigns[]> = {
  '1': [
    {
      id: 'v1',
      patientId: '1',
      timestamp: '2025-05-15T08:30:00',
      temperature: 38.2,
      bloodPressureSystolic: 130,
      bloodPressureDiastolic: 85,
      heartRate: 88,
      bloodSugar: 110,
      respiratoryRate: 18,
      oxygenSaturation: 94,
      painLevel: 3,
      createdAt: '2025-05-15T08:30:00', // Added missing required field
      updatedAt: '2025-05-15T08:30:00'  // Added missing required field
    },
    {
      id: 'v2',
      patientId: '1',
      timestamp: '2025-05-15T14:30:00',
      temperature: 37.8,
      bloodPressureSystolic: 125,
      bloodPressureDiastolic: 82,
      heartRate: 85,
      bloodSugar: 105,
      respiratoryRate: 16,
      oxygenSaturation: 96,
      painLevel: 2,
      createdAt: '2025-05-15T14:30:00', // Added missing required field
      updatedAt: '2025-05-15T14:30:00'  // Added missing required field
    },
    {
      id: 'v3',
      patientId: '1',
      timestamp: '2025-05-15T20:30:00',
      temperature: 37.5,
      bloodPressureSystolic: 120,
      bloodPressureDiastolic: 80,
      heartRate: 82,
      bloodSugar: 100,
      respiratoryRate: 15,
      oxygenSaturation: 97,
      painLevel: 1,
      createdAt: '2025-05-15T20:30:00', // Added missing required field
      updatedAt: '2025-05-15T20:30:00'  // Added missing required field
    }
  ],
  '2': [
    {
      id: 'v4',
      patientId: '2',
      timestamp: '2025-05-15T09:00:00',
      temperature: 36.8,
      bloodPressureSystolic: 140,
      bloodPressureDiastolic: 90,
      heartRate: 75,
      respiratoryRate: 16,
      oxygenSaturation: 98,
      painLevel: 4,
      createdAt: '2025-05-15T09:00:00', // Added missing required field
      updatedAt: '2025-05-15T09:00:00'  // Added missing required field
    }
  ]
};

const MOCK_TREATMENTS: Record<string, Treatment[]> = {
  '1': [
    {
      id: 't1',
      patientId: '1',
      timestamp: '2025-05-15T10:00:00',
      description: 'IV Antibiotic administration',
      performedBy: 'Nurse Smith',
      type: 'medication',
      status: 'completed',
      createdAt: '2025-05-15T10:00:00', // Added missing required field
      updatedAt: '2025-05-15T10:00:00'  // Added missing required field
    },
    {
      id: 't2',
      patientId: '1',
      timestamp: '2025-05-15T16:00:00',
      description: 'Chest X-ray',
      performedBy: 'Dr. Wilson',
      type: 'test',
      status: 'completed',
      results: 'Showing improvement in lung infiltrates',
      createdAt: '2025-05-15T16:00:00', // Added missing required field
      updatedAt: '2025-05-15T16:00:00'  // Added missing required field
    },
    {
      id: 't3',
      patientId: '1',
      timestamp: '2025-05-16T10:00:00',
      description: 'Blood culture',
      performedBy: 'Lab technician',
      type: 'test',
      status: 'scheduled',
      createdAt: '2025-05-15T10:00:00', // Added missing required field
      updatedAt: '2025-05-15T10:00:00'  // Added missing required field
    }
  ],
  '2': [
    {
      id: 't4',
      patientId: '2',
      timestamp: '2025-05-15T11:30:00',
      description: 'Physical therapy session',
      performedBy: 'PT Johnson',
      type: 'procedure',
      status: 'completed',
      createdAt: '2025-05-15T11:30:00', // Added missing required field
      updatedAt: '2025-05-15T11:30:00'  // Added missing required field
    }
  ]
};

const MOCK_MEDICATIONS: Record<string, Medication[]> = {
  '1': [
    {
      id: 'm1',
      patientId: '1',
      name: 'Azithromycin',
      dosage: '500mg',
      frequency: 'Once daily',
      startDate: '2025-05-13',
      endDate: '2025-05-18',
      instructions: 'Take with food',
      status: 'active',
      createdAt: '2025-05-13T00:00:00', // Added missing required field
      updatedAt: '2025-05-13T00:00:00'  // Added missing required field
    },
    {
      id: 'm2',
      patientId: '1',
      name: 'Paracetamol',
      dosage: '1000mg',
      frequency: 'Every 6 hours as needed',
      startDate: '2025-05-13',
      instructions: 'For fever or pain',
      status: 'active',
      createdAt: '2025-05-13T00:00:00', // Added missing required field
      updatedAt: '2025-05-13T00:00:00'  // Added missing required field
    }
  ],
  '2': [
    {
      id: 'm3',
      patientId: '2',
      name: 'Tramadol',
      dosage: '50mg',
      frequency: 'Every 6 hours as needed',
      startDate: '2025-05-03',
      instructions: 'For pain management',
      status: 'active',
      createdAt: '2025-05-03T00:00:00', // Added missing required field
      updatedAt: '2025-05-03T00:00:00'  // Added missing required field
    },
    {
      id: 'm4',
      patientId: '2',
      name: 'Enoxaparin',
      dosage: '40mg',
      frequency: 'Once daily',
      startDate: '2025-05-03',
      instructions: 'Subcutaneous injection',
      status: 'active',
      createdAt: '2025-05-03T00:00:00', // Added missing required field
      updatedAt: '2025-05-03T00:00:00'  // Added missing required field
    }
  ]
};

const MOCK_INVESTIGATIONS: Record<string, Investigation[]> = {
  '1': [
    {
      id: 'i1',
      patientId: '1',
      type: 'blood-test',
      date: '2025-05-13',
      orderedDate: '2025-05-13',
      scheduledDate: '2025-05-13',
      status: 'completed',
      results: 'WBC elevated, CRP elevated',
      result: 'WBC elevated, CRP elevated',
      resultAvailableDate: '2025-05-14',
      createdAt: '2025-05-13T00:00:00', // Added missing required field
      updatedAt: '2025-05-13T00:00:00'  // Added missing required field
    },
    {
      id: 'i2',
      patientId: '1',
      type: 'x-ray',
      date: '2025-05-13',
      orderedDate: '2025-05-13',
      scheduledDate: '2025-05-13',
      status: 'completed',
      results: 'Bilateral lung infiltrates consistent with pneumonia',
      result: 'Bilateral lung infiltrates consistent with pneumonia',
      resultAvailableDate: '2025-05-13',
      createdAt: '2025-05-13T00:00:00', // Added missing required field
      updatedAt: '2025-05-13T00:00:00'  // Added missing required field
    },
    {
      id: 'i3',
      patientId: '1',
      type: 'blood-test',
      date: '2025-05-16',
      orderedDate: '2025-05-16',
      scheduledDate: '2025-05-16',
      status: 'scheduled',
      result: '',
      createdAt: '2025-05-16T00:00:00', // Added missing required field
      updatedAt: '2025-05-16T00:00:00'  // Added missing required field
    }
  ],
  '2': [
    {
      id: 'i4',
      patientId: '2',
      type: 'x-ray',
      date: '2025-05-03',
      orderedDate: '2025-05-03',
      scheduledDate: '2025-05-03',
      status: 'completed',
      results: 'Right hip fracture',
      result: 'Right hip fracture',
      resultAvailableDate: '2025-05-03',
      createdAt: '2025-05-03T00:00:00', // Added missing required field
      updatedAt: '2025-05-03T00:00:00'  // Added missing required field
    },
    {
      id: 'i5',
      patientId: '2',
      type: 'blood-test',
      date: '2025-05-04',
      orderedDate: '2025-05-03',
      scheduledDate: '2025-05-04',
      status: 'completed',
      results: 'Normal CBC, Electrolytes within range',
      result: 'Normal CBC, Electrolytes within range',
      resultAvailableDate: '2025-05-04',
      createdAt: '2025-05-04T00:00:00', // Added missing required field
      updatedAt: '2025-05-04T00:00:00'  // Added missing required field
    }
  ]
};

const MOCK_BILLS: Record<string, Bill> = {
  '1': {
    id: 'b1',
    patientId: '1',
    totalAmount: 2500,
    paidAmount: 0,
    dueDate: '2025-06-15',
    status: 'pending',
    items: [
      {
        id: 'bi1',
        description: 'Room charges (3 days)',
        amount: 1200,
        date: '2025-05-15',
        category: 'room'
      },
      {
        id: 'bi2',
        description: 'Medication',
        amount: 350,
        date: '2025-05-15',
        category: 'medication'
      },
      {
        id: 'bi3',
        description: 'Radiology services',
        amount: 450,
        date: '2025-05-15',
        category: 'procedure'
      },
      {
        id: 'bi4',
        description: 'Laboratory tests',
        amount: 300,
        date: '2025-05-15',
        category: 'procedure'
      },
      {
        id: 'bi5',
        description: 'Doctor consultation',
        amount: 200,
        date: '2025-05-15',
        category: 'consultation'
      }
    ]
  },
  '2': {
    id: 'b2',
    patientId: '2',
    totalAmount: 7800,
    paidAmount: 2000,
    dueDate: '2025-06-15',
    status: 'partial',
    items: [
      {
        id: 'bi6',
        description: 'Room charges (10 days)',
        amount: 4000,
        date: '2025-05-15',
        category: 'room'
      },
      {
        id: 'bi7',
        description: 'Hip surgery',
        amount: 2500,
        date: '2025-05-04',
        category: 'procedure'
      },
      {
        id: 'bi8',
        description: 'Medication',
        amount: 600,
        date: '2025-05-15',
        category: 'medication'
      },
      {
        id: 'bi9',
        description: 'Physiotherapy sessions',
        amount: 500,
        date: '2025-05-15',
        category: 'procedure'
      },
      {
        id: 'bi10',
        description: 'Doctor consultations',
        amount: 200,
        date: '2025-05-15',
        category: 'consultation'
      }
    ]
  }
};

const MOCK_STATUS: Record<string, PatientStatus[]> = {
  '1': [
    {
      id: 'ps1',
      patientId: '1',
      timestamp: '2025-05-15T08:30:00',
      breathing: 'difficulty',
      mobility: 'bedridden',
      eating: 'normal',
      consciousness: 'alert',
      notes: 'Patient experiencing shortness of breath on exertion',
      createdAt: '2025-05-15T08:30:00', // Added missing required field
      updatedAt: '2025-05-15T08:30:00'  // Added missing required field
    },
    {
      id: 'ps2',
      patientId: '1',
      timestamp: '2025-05-15T20:30:00',
      breathing: 'normal',
      mobility: 'assisted',
      eating: 'normal',
      consciousness: 'alert',
      notes: 'Improvement in respiratory symptoms after medication',
      createdAt: '2025-05-15T20:30:00', // Added missing required field
      updatedAt: '2025-05-15T20:30:00'  // Added missing required field
    }
  ],
  '2': [
    {
      id: 'ps3',
      patientId: '2',
      timestamp: '2025-05-15T09:00:00',
      breathing: 'normal',
      mobility: 'assisted',
      eating: 'normal',
      consciousness: 'alert',
      notes: 'Needs assistance to move from bed to chair',
      createdAt: '2025-05-15T09:00:00', // Added missing required field
      updatedAt: '2025-05-15T09:00:00'  // Added missing required field
    }
  ]
};

const MOCK_ALERTS: Alert[] = [
  {
    id: 'a1',
    patientId: '1',
    timestamp: '2025-05-15T13:45:00',
    message: 'Patient reporting increased chest pain',
    type: 'emergency',
    status: 'resolved',
    acknowledgedBy: 'Nurse Smith',
    acknowledgedAt: '2025-05-15T13:50:00'
  },
  {
    id: 'a2',
    patientId: '2',
    timestamp: '2025-05-15T10:30:00',
    message: 'Patient due for pain medication',
    type: 'reminder',
    status: 'acknowledged',
    acknowledgedBy: 'Nurse Johnson',
    acknowledgedAt: '2025-05-15T10:35:00'
  },
  {
    id: 'a3',
    patientId: '1',
    timestamp: '2025-05-16T08:00:00',
    message: 'Blood test scheduled',
    type: 'reminder',
    status: 'active'
  }
];

// API functions

// Simulate API delay for realistic frontend testing
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Patient API
export const getPatients = async (): Promise<Patient[]> => {
  await delay(500);
  return [...MOCK_PATIENTS];
};

export const getPatient = async (id: string): Promise<Patient> => {
  await delay(300);
  const patient = MOCK_PATIENTS.find(p => p.id === id);
  if (!patient) {
    throw new Error('Patient not found');
  }
  return { ...patient };
};

export const createPatient = async (patient: Omit<Patient, 'id'>): Promise<Patient> => {
  await delay(600);
  const newPatient = {
    ...patient,
    id: Math.random().toString(36).substring(2, 9)
  };
  MOCK_PATIENTS.push(newPatient);
  return { ...newPatient };
};

export const updatePatient = async (id: string, updates: Partial<Patient>): Promise<Patient> => {
  await delay(500);
  const index = MOCK_PATIENTS.findIndex(p => p.id === id);
  if (index === -1) {
    throw new Error('Patient not found');
  }
  
  const updatedPatient = { ...MOCK_PATIENTS[index], ...updates };
  MOCK_PATIENTS[index] = updatedPatient;
  return { ...updatedPatient };
};

// Vital signs API
export const getPatientVitalSigns = async (patientId: string): Promise<VitalSigns[]> => {
  await delay(300);
  return [...(MOCK_VITALS[patientId] || [])];
};

export const addVitalSigns = async (vitalSigns: Omit<VitalSigns, 'id'>): Promise<VitalSigns> => {
  await delay(400);
  const newVitalSigns = {
    ...vitalSigns,
    id: Math.random().toString(36).substring(2, 9)
  };
  
  if (!MOCK_VITALS[vitalSigns.patientId]) {
    MOCK_VITALS[vitalSigns.patientId] = [];
  }
  
  MOCK_VITALS[vitalSigns.patientId].push(newVitalSigns);
  return { ...newVitalSigns };
};

// Treatments API
export const getPatientTreatments = async (patientId: string): Promise<Treatment[]> => {
  await delay(300);
  return [...(MOCK_TREATMENTS[patientId] || [])];
};

export const addTreatment = async (treatment: Omit<Treatment, 'id'>): Promise<Treatment> => {
  await delay(400);
  const newTreatment = {
    ...treatment,
    id: Math.random().toString(36).substring(2, 9)
  };
  
  if (!MOCK_TREATMENTS[treatment.patientId]) {
    MOCK_TREATMENTS[treatment.patientId] = [];
  }
  
  MOCK_TREATMENTS[treatment.patientId].push(newTreatment);
  return { ...newTreatment };
};

export const updateTreatment = async (id: string, patientId: string, updates: Partial<Treatment>): Promise<Treatment> => {
  await delay(300);
  const treatments = MOCK_TREATMENTS[patientId] || [];
  const index = treatments.findIndex(t => t.id === id);
  
  if (index === -1) {
    throw new Error('Treatment not found');
  }
  
  const updatedTreatment = { ...treatments[index], ...updates };
  treatments[index] = updatedTreatment;
  return { ...updatedTreatment };
};

// Medications API
export const getPatientMedications = async (patientId: string): Promise<Medication[]> => {
  await delay(300);
  return [...(MOCK_MEDICATIONS[patientId] || [])];
};

export const addMedication = async (medication: Omit<Medication, 'id'>): Promise<Medication> => {
  await delay(400);
  const newMedication = {
    ...medication,
    id: Math.random().toString(36).substring(2, 9)
  };
  
  if (!MOCK_MEDICATIONS[medication.patientId]) {
    MOCK_MEDICATIONS[medication.patientId] = [];
  }
  
  MOCK_MEDICATIONS[medication.patientId].push(newMedication);
  return { ...newMedication };
};

// Investigations API
export const getPatientInvestigations = async (patientId: string): Promise<Investigation[]> => {
  await delay(300);
  return [...(MOCK_INVESTIGATIONS[patientId] || [])];
};

export const addInvestigation = async (investigation: Omit<Investigation, 'id'>): Promise<Investigation> => {
  await delay(400);
  const newInvestigation = {
    ...investigation,
    id: Math.random().toString(36).substring(2, 9)
  };
  
  if (!MOCK_INVESTIGATIONS[investigation.patientId]) {
    MOCK_INVESTIGATIONS[investigation.patientId] = [];
  }
  
  MOCK_INVESTIGATIONS[investigation.patientId].push(newInvestigation);
  return { ...newInvestigation };
};

// Bill API
export const getPatientBill = async (patientId: string): Promise<Bill | null> => {
  await delay(300);
  return MOCK_BILLS[patientId] ? { ...MOCK_BILLS[patientId] } : null;
};

// Alerts API
export const getAlerts = async (patientId?: string): Promise<Alert[]> => {
  await delay(300);
  if (patientId) {
    return MOCK_ALERTS.filter(a => a.patientId === patientId);
  }
  return [...MOCK_ALERTS];
};

export const createAlert = async (alert: Omit<Alert, 'id'>): Promise<Alert> => {
  await delay(400);
  const newAlert = {
    ...alert,
    id: Math.random().toString(36).substring(2, 9)
  };
  
  MOCK_ALERTS.push(newAlert);
  return { ...newAlert };
};

export const acknowledgeAlert = async (id: string, acknowledgedBy: string): Promise<Alert> => {
  await delay(300);
  const index = MOCK_ALERTS.findIndex(a => a.id === id);
  
  if (index === -1) {
    throw new Error('Alert not found');
  }
  
  const updatedAlert = { 
    ...MOCK_ALERTS[index], 
    status: 'acknowledged' as const,
    acknowledgedBy,
    acknowledgedAt: new Date().toISOString()
  };
  
  MOCK_ALERTS[index] = updatedAlert;
  return { ...updatedAlert };
};

// Patient Status API
export const getPatientStatus = async (patientId: string): Promise<PatientStatus[]> => {
  await delay(300);
  return [...(MOCK_STATUS[patientId] || [])];
};

export const updatePatientStatus = async (status: Omit<PatientStatus, 'id'>): Promise<PatientStatus> => {
  await delay(400);
  const newStatus = {
    ...status,
    id: Math.random().toString(36).substring(2, 9)
  };
  
  if (!MOCK_STATUS[status.patientId]) {
    MOCK_STATUS[status.patientId] = [];
  }
  
  MOCK_STATUS[status.patientId].push(newStatus);
  return { ...newStatus };
};

// Additional API functions for bill management
export const updateBill = async (patientId: string, bill: Bill): Promise<Bill> => {
  await delay(500);
  
  // If bill exists, update it
  if (MOCK_BILLS[patientId]) {
    MOCK_BILLS[patientId] = { ...bill };
  } else {
    // If bill doesn't exist yet, create a new one
    MOCK_BILLS[patientId] = { ...bill };
  }
  
  return { ...MOCK_BILLS[patientId] };
};
