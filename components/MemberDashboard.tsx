import { useRouter } from 'expo-router';
import { ArrowUpRight, GraduationCap, Plus, Wallet } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, RefreshControl, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../utils/supabase';

export default function MemberDashboard() {
  const { user } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [stats, setStats] = useState({ total: 0, scholarships: 0 });
  const [recentContributions, setRecentContributions] = useState<any[]>([]);

  const fetchData = async () => {
    if (!user) return;
    const { data: contribData } = await supabase.from('contributions').select('amount').eq('user_id', user.id);
    const total = contribData?.reduce((acc, curr) => acc + curr.amount, 0) || 0;

    const { data: recent } = await supabase.from('contributions')
      .select('*').eq('user_id', user.id).order('created_at', { ascending: false }).limit(10);

    setStats({ total, scholarships: 0 });
    setRecentContributions(recent || []);
    setLoading(false);
    setRefreshing(false);
  };

  useEffect(() => { fetchData(); }, [user]);

  if (loading) return <View className="flex-1 justify-center items-center"><ActivityIndicator color="#2563eb" /></View>;

  return (
    <ScrollView 
      className="flex-1 bg-slate-50" 
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); fetchData(); }} />}
    >
      <View className="bg-blue-600 pt-16 pb-12 px-6 rounded-b-[40px] shadow-xl">
        <Animated.View entering={FadeInUp.delay(200)}>
          <Text className="text-blue-100 text-lg">Member Portal</Text>
          <Text className="text-white text-3xl font-bold">Welcome Back</Text>
        </Animated.View>
      </View>

      <View className="flex-row px-4 -mt-8 gap-4">
        <View className="bg-blue-50 flex-1 p-4 rounded-3xl shadow-sm border border-white/50">
          <Wallet size={20} color="#2563eb" />
          <Text className="text-slate-500 text-xs font-medium mt-2">Total Donated</Text>
          <Text className="text-slate-900 text-xl font-bold">${stats.total}</Text>
        </View>
        <View className="bg-emerald-50 flex-1 p-4 rounded-3xl shadow-sm border border-white/50">
          <GraduationCap size={20} color="#059669" />
          <Text className="text-slate-500 text-xs font-medium mt-2">Scholarships</Text>
          <Text className="text-slate-900 text-xl font-bold">{stats.scholarships}</Text>
        </View>
      </View>

      <View className="p-6">
        <Text className="text-xl font-bold text-slate-800 mb-4">Recent Contributions</Text>
        {recentContributions.map((item) => (
          <View key={item.id} className="bg-white p-4 rounded-2xl mb-3 flex-row items-center justify-between shadow-sm border border-slate-100">
            <View className="flex-row items-center space-x-4">
              <View className="bg-slate-100 p-3 rounded-full"><ArrowUpRight size={20} color="#64748b" /></View>
              <View><Text className="font-bold text-slate-800">{item.payment_method}</Text><Text className="text-slate-500 text-xs">{new Date(item.created_at).toLocaleDateString()}</Text></View>
            </View>
            <Text className="font-bold text-slate-900 text-lg">${item.amount}</Text>
          </View>
        ))}
      </View>

      <TouchableOpacity 
        onPress={() => router.push('/contribute' as any)}
        className="mx-6 bg-blue-600 p-5 rounded-2xl flex-row justify-center items-center shadow-lg mb-10"
      >
        <Plus size={24} color="white" />
        <Text className="text-white font-bold text-lg ml-2">New Contribution</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}