import { supabase } from '@/supabase/client';
import type { Contribution } from '@/types/database';

export async function getMemberContributions(
  userId: string,
  limit = 10
): Promise<Contribution[]> {
  const { data, error } = await supabase
    .from('contributions')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(limit);

  if (error) throw error;
  return (data as Contribution[]) ?? [];
}

export async function getMemberTotalDonations(userId: string): Promise<number> {
  const { data, error } = await supabase
    .from('contributions')
    .select('amount')
    .eq('user_id', userId);

  if (error) throw error;

  const total = (data ?? []).reduce((sum: number, row: { amount: number }) => sum + row.amount, 0);
  return total;
}

export async function getMemberContributionHistory(
  userId: string,
  limit = 50
): Promise<Contribution[]> {
  const { data, error } = await supabase
    .from('contributions')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(limit);

  if (error) throw error;
  return (data as Contribution[]) ?? [];
}
