import React from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Platform, KeyboardAvoidingView } from 'react-native';
import { Link, useRouter } from 'expo-router';
import { User, Mail, Badge, Lock, CheckCircle } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Register() {
  const router = useRouter();

  const handleSubmit = () => {
    router.replace('/dashboard');
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <ScrollView 
          contentContainerStyle={{ flexGrow: 1, alignItems: 'center', justifyContent: 'center', padding: 24 }}
          showsVerticalScrollIndicator={false}
        >
          <View className="w-full max-w-lg">
            {/* Branding Header */}
            <View className="items-center mb-10">
              <View className="flex-row items-center gap-2 mb-2">
                <View className="w-12 h-12 bg-primary rounded-lg items-center justify-center shadow-lg shadow-primary/20">
                  <Text className="text-white font-headline font-extrabold text-2xl tracking-tighter">P</Text>
                </View>
                <View className="flex-row items-center">
                  <Text className="font-headline font-extrabold text-2xl tracking-tighter text-primary uppercase">Park</Text>
                  <Text className="font-headline font-extrabold text-2xl tracking-tighter text-slate-400 uppercase">Addis</Text>
                </View>
              </View>
            </View>

            {/* Registration Card */}
            <View className="bg-white w-full rounded-3xl overflow-hidden shadow-sm border border-slate-100">
              <View className="bg-primary p-8 items-center border-b border-dashed border-white/20">
                <Text className="text-white font-headline text-2xl font-bold">Admin Registration</Text>
                <Text className="text-white/70 text-[10px] font-bold uppercase tracking-widest mt-2 text-center">COMPLETE THE FORM TO SET UP YOUR ADMINISTRATIVE PROFILE</Text>
              </View>

              <View className="p-8 gap-8">
                <View className="gap-6">
                  <Text className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">Identity & Account</Text>
                  
                  {/* Full Name */}
                  <View>
                    <Text className="text-sm font-medium text-slate-700 mb-2 px-1">Full Name</Text>
                    <View className="relative justify-center">
                      <View className="absolute left-4 z-10">
                        <User size={20} color="#94a3b8" />
                      </View>
                      <TextInput
                        className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl text-slate-900 font-headline font-semibold focus:border-primary"
                        placeholder="Abebe Bikila"
                        placeholderTextColor="#94a3b8"
                      />
                    </View>
                  </View>

                  {/* Work Email */}
                  <View>
                    <Text className="text-sm font-medium text-slate-700 mb-2 px-1">Work Email</Text>
                    <View className="relative justify-center">
                      <View className="absolute left-4 z-10">
                        <Mail size={20} color="#94a3b8" />
                      </View>
                      <TextInput
                        className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl text-slate-900 font-headline font-semibold focus:border-primary"
                        placeholder="abebe.b@parkaddis.com"
                        keyboardType="email-address"
                        autoCapitalize="none"
                        placeholderTextColor="#94a3b8"
                      />
                    </View>
                  </View>

                  {/* Employee ID */}
                  <View>
                    <Text className="text-sm font-medium text-slate-700 mb-2 px-1">Employee ID</Text>
                    <View className="relative justify-center">
                      <View className="absolute left-4 z-10">
                        <Badge size={20} color="#94a3b8" />
                      </View>
                      <TextInput
                        className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl text-slate-900 font-headline font-semibold focus:border-primary"
                        placeholder="PA-9921"
                        placeholderTextColor="#94a3b8"
                      />
                    </View>
                  </View>

                  {/* Password */}
                  <View>
                    <Text className="text-sm font-medium text-slate-700 mb-2 px-1">Password</Text>
                    <View className="relative justify-center">
                      <View className="absolute left-4 z-10">
                        <Lock size={20} color="#94a3b8" />
                      </View>
                      <TextInput
                        className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl text-slate-900 font-headline font-semibold focus:border-primary"
                        placeholder="••••••••"
                        secureTextEntry
                        placeholderTextColor="#94a3b8"
                      />
                    </View>
                  </View>
                </View>

                <View className="pt-2">
                  <TouchableOpacity
                    onPress={handleSubmit}
                    className="w-full bg-primary flex-row items-center justify-center py-5 rounded-2xl shadow-xl shadow-primary/20 active:opacity-90 gap-2"
                  >
                    <Text className="text-white font-headline font-bold text-base">Complete Registration</Text>
                    <CheckCircle size={20} color="white" />
                  </TouchableOpacity>
                </View>

                <View className="flex-row justify-center pt-2 gap-1 pb-4">
                  <Text className="text-slate-500 text-sm">Already have an admin account?</Text>
                  <Link href="/login" asChild>
                    <TouchableOpacity>
                      <Text className="text-primary font-bold text-sm">Log In</Text>
                    </TouchableOpacity>
                  </Link>
                </View>
              </View>
            </View>

            {/* System Footer */}
            <View className="mt-12 items-center pb-8">
              <Text className="text-[10px] font-bold uppercase tracking-widest text-slate-400 text-center">© 2024 ParkAddis Management Systems. All rights reserved.</Text>
              <View className="flex-row justify-center gap-6 mt-4">
                <Text className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">Privacy Policy</Text>
                <Text className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">Help Center</Text>
              </View>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
