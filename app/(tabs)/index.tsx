import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Dashboard() {
  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <ScrollView className="p-6">
        <View className="mb-6">
          <Text className="text-3xl font-bold text-slate-900">Trust Scholarship</Text>
          <Text className="text-slate-500">Member Portal</Text>
        </View>

        {/* Status Card */}
        <View className="bg-blue-600 p-6 rounded-3xl shadow-lg mb-8">
          <Text className="text-blue-100 text-sm font-medium">Total Contribution</Text>
          <Text className="text-white text-4xl font-bold mt-1">₹12,500</Text>
          <View className="mt-4 bg-blue-500/30 p-2 rounded-lg self-start">
            <Text className="text-white text-xs">Status: Active Member</Text>
          </View>
        </View>

        <Text className="text-xl font-semibold text-slate-800 mb-4">Quick Actions</Text>
        
        <View className="flex-row justify-between">
          <TouchableOpacity className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 w-[48%] items-center">
            <Text className="text-blue-600 font-bold">Contribute</Text>
          </TouchableOpacity>
          
          <TouchableOpacity className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 w-[48%] items-center">
            <Text className="text-slate-600 font-bold">Apply</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}