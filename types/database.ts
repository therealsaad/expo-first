export type UserRole = 'member' | 'student' | 'admin';

export interface User {
  id: string;
  name: string;
  role: UserRole;
  phone: string | null;
  address: string | null;
  reference_source: string | null;
  monthly_updates: boolean;
  created_at: string;
}

export interface Contribution {
  id: string;
  user_id: string;
  amount: number;
  payment_method: string;
  note: string | null;
  created_at: string;
}

export interface Scholarship {
  id: string;
  student_id: string;
  sponsor_member_id: string;
  amount: number;
  description: string | null;
  status: string;
  created_at: string;
}

export interface Application {
  id: string;
  student_id: string;
  education_details: string | null;
  family_income: number | null;
  institution_name: string | null;
  course_details: string | null;
  reason: string | null;
  documents: string[] | null;
  status: 'pending' | 'approved' | 'rejected';
  ai_summary: string | null;
  admin_notes: string | null;
}
