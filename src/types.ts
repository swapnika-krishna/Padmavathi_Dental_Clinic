export interface Doctor {
  id: string;
  name: string;
  qualification: string;
  specialization: string[];
  experience: string;
  availability: string;
  bio: string;
  languages: string[];
  photo: string;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  estimatedTime: string;
  benefits: string[];
  icon: string;
  image: string;
}

export interface Appointment {
  id: string;
  patientName: string;
  phone: string;
  email: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  doctorId: string;
  serviceId: string;
  date: string;
  time: string;
  notes?: string;
  status: 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';
  createdAt: string;
}

export interface Timing {
  day: string;
  morningTime: string;
  eveningTime: string;
  isClosed: boolean;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  text: string;
  date: string;
}

export interface GalleryItem {
  id: string;
  url: string;
  category: 'Interior' | 'Treatment' | 'Equipment' | 'Reception' | 'Doctors' | 'Patients' | 'BeforeAfter';
  title: string;
}

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  status: 'Unread' | 'Read' | 'Archived';
  createdAt: string;
}

export interface DashboardStats {
  totalAppointments: number;
  todayAppointments: number;
  pendingAppointments: number;
  totalPatients: number;
  satisfactionRate: number;
  ratingAverage: number;
  ratingCount: number;
}
