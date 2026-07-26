export interface User {
  id: string;
  name: string;
  email: string;
  role?: 'patient' | 'doctor';
  avatar?: string;
  bloodType?: string;
  age?: number;
  gender?: string;
  heightCm?: number;
  weightKg?: number;
  allergies?: string[];
  chronicConditions?: string[];
  emergencyContact?: {
    name: string;
    relationship: string;
    phone: string;
  };
  fastApiUrl?: string;
}

export interface HealthMetric {
  id: string;
  name: string;
  value: string;
  unit: string;
  status: 'normal' | 'warning' | 'critical' | 'optimal';
  change?: string;
  date: string;
  history?: { time: string; value: number }[];
}

export interface MedicalReport {
  id: string;
  title: string;
  patientName: string;
  date: string;
  facility: string;
  doctorName?: string;
  fileType: 'pdf' | 'dicom' | 'image' | 'text';
  fileUrl?: string;
  fileName: string;
  fileSize?: string;
  summary: string;
  keyFindings: string[];
  riskLevel: 'low' | 'moderate' | 'high' | 'critical';
  abnormalMetrics: {
    metric: string;
    measured: string;
    reference: string;
    significance: string;
  }[];
  recommendations: string[];
  followUpDays?: number;
  rawText?: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  audioUrl?: string;
  reportRef?: string;
  suggestedActions?: string[];
  medicalDisclaimer?: boolean;
}

export interface ChatSession {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  messageCount: number;
  category: 'general' | 'symptom_check' | 'report_analysis' | 'medication';
  lastMessage: string;
  messages: ChatMessage[];
}

export interface Medication {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  timesOfDay: string[];
  purpose: string;
  doctor: string;
  refillCount: number;
  startDate: string;
  endDate?: string;
  status: 'active' | 'completed' | 'paused';
  todaysLogs: {
    time: string;
    taken: boolean;
    takenAt?: string;
  }[];
  instructions?: string;
}

export interface ApiConfig {
  useFastApi: boolean;
  fastApiBaseUrl: string;
  apiKey?: string;
  status: 'connected' | 'disconnected' | 'mock_mode' | 'testing';
}
