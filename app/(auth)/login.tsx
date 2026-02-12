import { useRouter } from 'expo-router';
import React from 'react';
import { KeyboardAvoidingView, Platform, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { supabase } from '../../utils/supabase';

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [loading, setLoading] = React.useState(false);

  async function signInWithEmail() {
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({
      email: email,
      password: password,
    });

    if (error) alert(error.message);
    setLoading(false);
  }

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1 bg-slate-50 justify-center p-6"
    >
      {/* Header Animation */}
      <Animated.View entering={FadeInUp.duration(1000).springify()} className="items-center mb-10">
        <View className="w-20 h-20 bg-blue-600 rounded-2xl items-center justify-center shadow-xl shadow-blue-300 mb-4">
          <Text className="text-white text-3xl font-bold">T</Text>
        </View>
        <Text className="text-2xl font-bold text-slate-800">Welcome Back</Text>
        <Text className="text-slate-500 mt-2">Trust Scholarship Management</Text>
      </Animated.View>

      {/* Form Animation */}
      <Animated.View entering={FadeInDown.delay(200).duration(1000).springify()} className="space-y-4">
        <View>
          <Text className="text-slate-600 mb-2 ml-1 font-medium">Email Address</Text>
          <TextInput
            className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm"
            placeholder="name@trust.com"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
          />
        </View>

        <View className="mt-4">
          <Text className="text-slate-600 mb-2 ml-1 font-medium">Password</Text>
          <TextInput
            className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm"
            placeholder="••••••••"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
        </View>

        <TouchableOpacity 
          onPress={signInWithEmail}
          disabled={loading}
          className="bg-blue-600 p-4 rounded-xl mt-6 shadow-lg shadow-blue-200 active:bg-blue-700"
        >
          <Text className="text-white text-center font-bold text-lg">
            {loading ? 'Signing in...' : 'Sign In'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity 
          onPress={() => router.push('/(auth)/register' as any)}
          className="mt-4"
        >
          <Text className="text-center text-slate-500">
            Don't have an account? <Text className="text-blue-600 font-bold">Register</Text>
          </Text>
        </TouchableOpacity>
      </Animated.View>
    </KeyboardAvoidingView>
  );
}