import { supabase } from '../utils/supabase';

export interface ScholarshipApplication {
  student_id: string;
  education_details: string;
  family_income: number;
  institution_name: string;
  course_details: string;
  reason: string;
  status: 'pending' | 'approved' | 'rejected';
}

export const scholarshipService = {
  async submitApplication(application: ScholarshipApplication) {
    const { data, error } = await supabase
      .from('applications')
      .insert([application])
      .select();

    if (error) throw error;
    return data;
  },

  async getStudentApplications(studentId: string) {
    const { data, error } = await supabase
      .from('applications')
      .select('*')
      .eq('student_id', studentId)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data;
  }
};