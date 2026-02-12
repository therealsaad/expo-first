import { useRouter } from 'expo-router';
import { Banknote, ChevronLeft, GraduationCap, School } from 'lucide-react-native';
import React, { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Animated, { FadeInRight, FadeInUp } from 'react-native-reanimated';
import { useAuth } from '../context/AuthContext';
import { scholarshipService } from '../services/scholarshipService';

export default function ApplyScholarship() {
  const router = useRouter();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  
  const [form, setForm] = useState({
    institution_name: '',
    course_details: '',
    education_details: '',
    family_income: '',
    reason: '',
  });

  const handleSubmit = async () => {
    if (!form.institution_name || !form.family_income || !form.reason) {
      Alert.alert('Missing Fields', 'Please fill in all required information.');
      return;
    }

    setLoading(true);
    try {
      await scholarshipService.submitApplication({
        student_id: user?.id || '',
        institution_name: form.institution_name,
        course_details: form.course_details,
        education_details: form.education_details,
        family_income: parseFloat(form.family_income),
        reason: form.reason,
        status: 'pending',
      });
      Alert.alert('Submitted!', 'Your application is under review.');
      router.back();
    } catch (error: any) {
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
      className="flex-1 bg-slate-50"
    >
      <ScrollView className="flex-1 p-6">
        <TouchableOpacity onPress={() => router.back()} className="mt-10 mb-4">
          <ChevronLeft size={28} color="#1e293b" />
        </TouchableOpacity>

        <Animated.View entering={FadeInUp.duration(600)}>
          <Text className="text-3xl font-bold text-slate-900">Scholarship App</Text>
          <Text className="text-slate-500 mb-8">Tell us about your educational journey.</Text>
        </Animated.View>

        <Animated.View entering={FadeInRight.delay(200)} className="space-y-4">
          {/* Institution Info */}
          <InputField 
            label="Institution Name" 
            icon={<School size={18} color="#64748b" />}
            placeholder="e.g. Stanford University"
            value={form.institution_name}
            onChangeText={(t: any) => setForm({...form, institution_name: t})}
          />

        <InputField 
            label="Course Details" 
            icon={<GraduationCap size={18} color="#64748b" />}
            placeholder="e.g. B.Tech Computer Science"
            value={form.course_details}
            onChangeText={(t: string) => setForm({...form, course_details: t})}
        />

        <InputField 
            label="Annual Family Income ($)" 
            icon={<Banknote size={18} color="#64748b" />}
            placeholder="0.00"
            keyboardType="numeric"
            value={form.family_income}
            onChangeText={(t: string) => setForm({...form, family_income: t})}
        />

          <View className="mb-4">
            <Text className="text-slate-600 mb-2 font-medium ml-1">Why do you need this scholarship?</Text>
            <TextInput
              multiline
              numberOfLines={4}
              textAlignVertical="top"
              className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm min-h-[120px]"
              placeholder="Describe your situation..."
              value={form.reason}
              onChangeText={(t) => setForm({...form, reason: t})}
            />
          </View>

          <TouchableOpacity 
            onPress={handleSubmit}
            disabled={loading}
            className="bg-blue-600 p-5 rounded-2xl shadow-xl shadow-blue-200 mt-4 mb-10"
          >
            <Text className="text-white text-center font-bold text-lg">
              {loading ? 'Submitting...' : 'Submit Application'}
            </Text>
          </TouchableOpacity>
        </Animated.View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

// Reusable Sub-component for inputs
function InputField({ label, icon, ...props }: any) {
  return (
    <View className="mb-4">
      <Text className="text-slate-600 mb-2 font-medium ml-1">{label}</Text>
      <View className="flex-row items-center bg-white rounded-2xl border border-slate-200 px-4 shadow-sm">
        {icon}
        <TextInput className="flex-1 p-4 text-slate-900" {...props} />
      </View>
    </View>
  );
}