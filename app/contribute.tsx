import { useRouter } from 'expo-router';
import { ChevronLeft, CreditCard, Landmark, QrCode } from 'lucide-react-native';
import React, { useState } from 'react';
import { Alert, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../utils/supabase';

export default function ContributeScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const [amount, setAmount] = useState('');
  const [method, setMethod] = useState<'UPI' | 'QR' | 'Manual'>('UPI');
  const [loading, setLoading] = useState(false);

  const handleContribution = async () => {
    if (!amount || isNaN(Number(amount))) {
      Alert.alert('Invalid Amount', 'Please enter a valid number.');
      return;
    }

    setLoading(true);
    const { error } = await supabase.from('contributions').insert([
      {
        user_id: user?.id,
        amount: parseFloat(amount),
        payment_method: method,
        created_at: new Date(),
      },
    ]);

    if (error) {
      Alert.alert('Error', error.message);
    } else {
      Alert.alert('Success', 'Thank you for your contribution!');
      router.back();
    }
    setLoading(false);
  };

  return (
    <ScrollView className="flex-1 bg-white p-6">
      <TouchableOpacity onPress={() => router.back()} className="mt-10 mb-6">
        <ChevronLeft size={28} color="#1e293b" />
      </TouchableOpacity>

      <Animated.View entering={FadeInDown.duration(600)}>
        <Text className="text-3xl font-bold text-slate-900">New Contribution</Text>
        <Text className="text-slate-500 mb-8">Support a student's dream today.</Text>

        <View className="mb-8">
          <Text className="text-slate-600 mb-2 font-medium">Amount ($)</Text>
          <TextInput
            placeholder="0.00"
            keyboardType="numeric"
            className="bg-slate-50 p-6 rounded-3xl text-3xl font-bold border border-slate-100 text-blue-600"
            value={amount}
            onChangeText={setAmount}
          />
        </View>

        <Text className="text-slate-600 mb-4 font-medium">Select Payment Method</Text>
        <View className="flex-row space-x-3 mb-10">
          <PaymentOption 
            active={method === 'UPI'} 
            onPress={() => setMethod('UPI')} 
            label="UPI" 
            icon={<Landmark size={20} color={method === 'UPI' ? '#fff' : '#64748b'} />} 
          />
          <PaymentOption 
            active={method === 'QR'} 
            onPress={() => setMethod('QR')} 
            label="QR Code" 
            icon={<QrCode size={20} color={method === 'QR' ? '#fff' : '#64748b'} />} 
          />
          <PaymentOption 
            active={method === 'Manual'} 
            onPress={() => setMethod('Manual')} 
            label="Manual" 
            icon={<CreditCard size={20} color={method === 'Manual' ? '#fff' : '#64748b'} />} 
          />
        </View>

        <TouchableOpacity 
          onPress={handleContribution}
          disabled={loading}
          className="bg-blue-600 p-5 rounded-2xl shadow-xl shadow-blue-200"
        >
          <Text className="text-white text-center font-bold text-lg">
            {loading ? 'Processing...' : 'Confirm Contribution'}
          </Text>
        </TouchableOpacity>
      </Animated.View>
    </ScrollView>
  );
}

function PaymentOption({ active, onPress, label, icon }: any) {
  return (
    <TouchableOpacity 
      onPress={onPress}
      className={`flex-1 p-4 rounded-2xl items-center border ${active ? 'bg-blue-600 border-blue-600' : 'bg-white border-slate-100'}`}
    >
      {icon}
      <Text className={`mt-2 font-bold text-[10px] ${active ? 'text-white' : 'text-slate-500'}`}>{label}</Text>
    </TouchableOpacity>
  );
}