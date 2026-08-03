export type ClassStatus = 'active' | 'draft' | 'cancelled';

export interface User {
  id: string;
  email: string;
  password: string;
}

export interface Teacher {
  id: string;
  full_name: string;
  email: string;
  password: string;
  gender: string;
  phone_number: string;
  date_of_birth: string | null;
  experience: string[];
  education: string[];
  certificates: string[];
  created_at: string;
}

export interface ClassItem {
  id: string;
  teacher_id: string;
  title: string;
  description: string;
  category: string;
  age_min: number;
  age_max: number;
  price: number;
  capacity: number;
  location: string;
  schedule_time: string;
  status: ClassStatus;
  created_at: string;
}

export interface ClassWithTeacher extends ClassItem {
  teachers: { id: string; full_name: string; email: string } | null;
}
