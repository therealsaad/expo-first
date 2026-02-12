import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Animated, { FadeInRight } from 'react-native-reanimated';
import { supabase } from '../../utils/supabase';

export default function RegisterScreen() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [role, setRole] = useState<'member' | 'student'>('member'); // Default role

  async function signUp() {
    setLoading(true);
    // 1. Create the Auth User
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName, role: role }
      }
    });

    if (error) {
      Alert.alert('Error', error.message);
    } else if (data.user) {
      // 2. Insert into our custom 'users' table
      const { error: dbError } = await supabase
        .from('users')
        .insert([
          { id: data.user.id, name: fullName, role: role }
        ]);
      
      if (dbError) Alert.alert('DB Error', dbError.message);
      else Alert.alert('Success', 'Account created! Please login.');
    }
    setLoading(false);
  }

  return (
    <ScrollView className="flex-1 bg-white p-6">
      <Animated.View entering={FadeInRight.duration(600)} className="mt-10">
        <Text className="text-3xl font-bold text-slate-800">Create Account</Text>
        <Text className="text-slate-500 mb-8">Join the Trust Management platform</Text>

        <View className="space-y-4">
          <Text className="font-medium text-slate-700">I am a:</Text>
          <View className="flex-row space-x-4 mb-6">
            {(['member', 'student'] as const).map((r) => (
              <TouchableOpacity
                key={r}
                onPress={() => setRole(r)}
                className={`flex-1 p-4 rounded-xl border-2 items-center ${role === r ? 'border-blue-600 bg-blue-50' : 'border-slate-100'}`}
              >
                <Text className={`capitalize font-bold ${role === r ? 'text-blue-600' : 'text-slate-500'}`}>{r}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <TextInput
            placeholder="Full Name"
            className="bg-slate-50 p-4 rounded-xl border border-slate-200"
            value={fullName}
            onChangeText={setFullName}
          />

          <TextInput
            placeholder="Email"
            autoCapitalize="none"
            className="bg-slate-50 p-4 rounded-xl border border-slate-200 mt-4"
            value={email}
            onChangeText={setEmail}
          />

          <TextInput
            placeholder="Password"
            secureTextEntry
            className="bg-slate-50 p-4 rounded-xl border border-slate-200 mt-4"
            value={password}
            onChangeText={setPassword}
          />

          <TouchableOpacity 
            onPress={signUp}
            disabled={loading}
            className="bg-blue-600 p-4 rounded-xl mt-8 shadow-lg shadow-blue-200"
          >
            <Text className="text-white text-center font-bold text-lg">
              {loading ? 'Creating Account...' : 'Register Now'}
            </Text>
          </TouchableOpacity>
        </View>
      </Animated.View>
    </ScrollView>
  );
}