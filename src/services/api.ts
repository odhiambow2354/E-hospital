import { Patient, VitalSigns, Treatment, Medication, Investigation, Bill, Alert, PatientStatus } from '@/types';

// Mock data for frontend development
const MOCK_PATIENTS: Patient[] = [
  {
    id: '1',
    name: 'John Doe',
    age: 45,
    gender: 'male',
    roomNumber: '301',
    admissionDate: '2023-04-12',
    diagnosis: 'Pneumonia',
    nextOfKin: {
      id: '101',
      name: 'Jane Doe',
      relationship: 'Wife',
      phone: '555-123-4567',
      phoneNumber: '555-123-4567', // Added the phoneNumber field
      email: 'family@example.com'
    },
    doctor: {
      id: '201',
      name: 'Dr. Sarah Wilson',
      specialization: 'Pulmonology'
    },
    isActive: true
  },
  {
    id: '2',
    name: 'Mary Johnson',
    age: 67,
    gender: 'female',
    roomNumber: '205',
    admissionDate: '2023-05-03',
    diagnosis: 'Hip fracture',
    doctor: {
      id: '202',
      name: 'Dr. Robert Brown',
      specialization: 'Orthopedics'
    },
    isActive: true
  },
  {
    id: '3',
    name: 'David Chen',
    age: 32,
    gender: 'male',
    roomNumber: '118',
    admissionDate: '2023-05-10',
    diagnosis: 'Appendicitis',
    doctor: {
      id: '203',
      name: 'Dr. Emily Clark',
      specialization: 'General Surgery'
    },
    isActive: false
  }
];

const MOCK_VITALS: Record<string, VitalSigns[]> = {
  '1': [
    {
      id: 'v1',
      patientId: '1',
      timestamp: '2023-05-15T08:30:00',
      temperature: 38.2,
      bloodPressureSystolic: 130,
      bloodPressureDiastolic: 85,
      heartRate: 88,
      bloodSugar: 110,
      respiratoryRate: 18,
      oxygenSaturation: 94,
      painLevel: 3
    },
    {
      id: 'v2',
      patientId: '1',
      timestamp: '2023-05-15T14:30:00',
      temperature: 37.8,
      bloodPressureSystolic: 125,
      bloodPressureDiastolic: 82,
      heartRate: 85,
      bloodSugar: 105,
      respiratoryRate: 16,
      oxygenSaturation: 96,
      painLevel: 2
    },
    {
      id: 'v3',
      patientId: '1',
      timestamp: '2023-05-15T20:30:00',
      temperature: 37.5,
      bloodPressureSystolic: 120,
      bloodPressureDiastolic: 80,
      heartRate: 82,
      bloodSugar: 100,
      respiratoryRate: 15,
      oxygenSaturation: 97,
      painLevel: 1
    }
  ],
  '2': [
    {
      id: 'v4',
      patientId: '2',
      timestamp: '2023-05-15T09:00:00',
      temperature: 36.8,
      bloodPressureSystolic: 140,
      bloodPressureDiastolic: 90,
      heartRate: 75,
      respiratoryRate: 16,
      oxygenSaturation: 98,
      painLevel: 4
    }
  ]
};

const MOCK_TREATMENTS: Record<string, Treatment[]> = {
  '1': [
    {
      id: 't1',
      patientId: '1',
      timestamp: '2023-05-15T10:00:00',
      description: 'IV Antibiotic administration',
      performedBy: 'Nurse Smith',
      type: 'medication',
      status: 'completed'
    },
    {
      id: 't2',
      patientId: '1',
      timestamp: '2023-05-15T16:00:00',
      description: 'Chest X-ray',
      performedBy: 'Dr. Wilson',
      type: 'test',
      status: 'completed',
      results: 'Showing improvement in lung infiltrates'
    },
    {
      id: 't3',
      patientId: '1',
      timestamp: '2023-05-16T10:00:00',
      description: 'Blood culture',
      performedBy: 'Lab technician',
      type: 'test',
      status: 'scheduled'
    }
  ],
  '2': [
    {
      id: 't4',
      patientId: '2',
      timestamp: '2023-05-15T11:30:00',
      description: 'Physical therapy session',
      performedBy: 'PT Johnson',
      type: 'procedure',
      status: 'completed'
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
      startDate: '2023-05-13',
      endDate: '2023-05-18',
      instructions: 'Take with food',
      status: 'active'
    },
    {
      id: 'm2',
      patientId: '1',
      name: 'Paracetamol',
      dosage: '1000mg',
      frequency: 'Every 6 hours as needed',
      startDate: '2023-05-13',
      instructions: 'For fever or pain',
      status: 'active'
    }
  ],
  '2': [
    {
      id: 'm3',
      patientId: '2',
      name: 'Tramadol',
      dosage: '50mg',
      frequency: 'Every 6 hours as needed',
      startDate: '2023-05-03',
      instructions: 'For pain management',
      status: 'active'
    },
    {
      id: 'm4',
      patientId: '2',
      name: 'Enoxaparin',
      dosage: '40mg',
      frequency: 'Once daily',
      startDate: '2023-05-03',
      instructions: 'Subcutaneous injection',
      status: 'active'
    }
  ]
};

const MOCK_INVESTIGATIONS: Record<string, Investigation[]> = {
  '1': [
    {
      id: 'i1',
      patientId: '1',
      type: 'blood-test',
      orderedDate: '2023-05-13',
      scheduledDate: '2023-05-13',
      status: 'completed',
      results: 'WBC elevated, CRP elevated',
      resultAvailableDate: '2023-05-14'
    },
    {
      id: 'i2',
      patientId: '1',
      type: 'x-ray',
      orderedDate: '2023-05-13',
      scheduledDate: '2023-05-13',
      status: 'completed',
      results: 'Bilateral lung infiltrates consistent with pneumonia',
      resultAvailableDate: '2023-05-13'
    },
    {
      id: 'i3',
      patientId: '1',
      type: 'blood-test',
      orderedDate: '2023-05-16',
      scheduledDate: '2023-05-16',
      status: 'scheduled'
    }
  ],
  '2': [
    {
      id: 'i4',
      patientId: '2',
      type: 'x-ray',
      orderedDate: '2023-05-03',
      scheduledDate: '2023-05-03',
      status: 'completed',
      results: 'Right hip fracture',
      resultAvailableDate: '2023-05-03'
    },
    {
      id: 'i5',
      patientId: '2',
      type: 'blood-test',
      orderedDate: '2023-05-03',
      scheduledDate: '2023-05-04',
      status: 'completed',
      results: 'Normal CBC, Electrolytes within range',
      resultAvailableDate: '2023-05-04'
    }
  ]
};

const MOCK_BILLS: Record<string, Bill> = {
  '1': {
    id: 'b1',
    patientId: '1',
    totalAmount: 2500,
    paidAmount: 0,
    dueDate: '2023-06-15',
    status: 'pending',
    items: [
      {
        id: 'bi1',
        description: 'Room charges (3 days)',
        amount: 1200,
        date: '2023-05-15',
        category: 'room'
      },
      {
        id: 'bi2',
        description: 'Medication',
        amount: 350,
        date: '2023-05-15',
        category: 'medication'
      },
      {
        id: 'bi3',
        description: 'Radiology services',
        amount: 450,
        date: '2023-05-15',
        category: 'procedure'
      },
      {
        id: 'bi4',
        description: 'Laboratory tests',
        amount: 300,
        date: '2023-05-15',
        category: 'procedure'
      },
      {
        id: 'bi5',
        description: 'Doctor consultation',
        amount: 200,
        date: '2023-05-15',
        category: 'consultation'
      }
    ]
  },
  '2': {
    id: 'b2',
    patientId: '2',
    totalAmount: 7800,
    paidAmount: 2000,
    dueDate: '2023-06-15',
    status: 'partial',
    items: [
      {
        id: 'bi6',
        description: 'Room charges (10 days)',
        amount: 4000,
        date: '2023-05-15',
        category: 'room'
      },
      {
        id: 'bi7',
        description: 'Hip surgery',
        amount: 2500,
        date: '2023-05-04',
        category: 'procedure'
      },
      {
        id: 'bi8',
        description: 'Medication',
        amount: 600,
        date: '2023-05-15',
        category: 'medication'
      },
      {
        id: 'bi9',
        description: 'Physiotherapy sessions',
        amount: 500,
        date: '2023-05-15',
        category: 'procedure'
      },
      {
        id: 'bi10',
        description: 'Doctor consultations',
        amount: 200,
        date: '2023-05-15',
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
      timestamp: '2023-05-15T08:30:00',
      breathing: 'difficulty',
      mobility: 'bedridden',
      eating: 'normal',
      consciousness: 'alert',
      notes: 'Patient experiencing shortness of breath on exertion'
    },
    {
      id: 'ps2',
      patientId: '1',
      timestamp: '2023-05-15T20:30:00',
      breathing: 'normal',
      mobility: 'assisted',
      eating: 'normal',
      consciousness: 'alert',
      notes: 'Improvement in respiratory symptoms after medication'
    }
  ],
  '2': [
    {
      id: 'ps3',
      patientId: '2',
      timestamp: '2023-05-15T09:00:00',
      breathing: 'normal',
      mobility: 'assisted',
      eating: 'normal',
      consciousness: 'alert',
      notes: 'Needs assistance to move from bed to chair'
    }
  ]
};

const MOCK_ALERTS: Alert[] = [
  {
    id: 'a1',
    patientId: '1',
    timestamp: '2023-05-15T13:45:00',
    message: 'Patient reporting increased chest pain',
    type: 'emergency',
    status: 'resolved',
    acknowledgedBy: 'Nurse Smith',
    acknowledgedAt: '2023-05-15T13:50:00'
  },
  {
    id: 'a2',
    patientId: '2',
    timestamp: '2023-05-15T10:30:00',
    message: 'Patient due for pain medication',
    type: 'reminder',
    status: 'acknowledged',
    acknowledgedBy: 'Nurse Johnson',
    acknowledgedAt: '2023-05-15T10:35:00'
  },
  {
    id: 'a3',
    patientId: '1',
    timestamp: '2023-05-16T08:00:00',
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
