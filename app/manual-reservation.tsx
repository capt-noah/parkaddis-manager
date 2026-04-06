import React, { useState, useCallback } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Platform, KeyboardAvoidingView } from 'react-native';
import { useRouter } from 'expo-router';
import { Car, CreditCard, Banknote, Clock, Hash, CheckCircle } from 'lucide-react-native';
import TopBar from '../components/TopBar';
import BottomNav from '../components/BottomNav';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../context/ThemeContext';

export default function ManualReservation() {
  const router = useRouter();
  const { isDark } = useTheme();
  const [paymentType, setPaymentType] = useState<'cash' | 'transfer'>('cash');

  const onSelectPayment = useCallback((type: 'cash' | 'transfer') => {
    setPaymentType(type);
  }, []);

  const handleSubmit = () => {
    // In a real app, this would submit the form data
    router.replace('/success');
  };

  const iconColor = isDark ? "#64748b" : "#94a3b8";
  const placeholderColor = isDark ? "#475569" : "#cbd5e1";

  return (
    <SafeAreaView className="flex-1 bg-background dark:bg-slate-900" edges={['top']}>
      <TopBar />
      
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <ScrollView 
          contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 8, paddingBottom: 100 }}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View className="mb-6 mt-4">
            <Text className="text-2xl font-headline font-bold tracking-tight text-primary dark:text-emerald-500">Manual Reservation</Text>
            <Text className="text-slate-500 dark:text-slate-400 font-medium mt-1">Register vehicle without a pre-printed ticket</Text>
          </View>

          {/* Manual Reservation Form */}
          <View className="bg-white dark:bg-slate-800 rounded-[32px] shadow-sm border border-slate-100 dark:border-slate-700 overflow-hidden w-full">
            <View className="p-8 border-b border-dashed border-slate-100 dark:border-slate-700 relative">
              <View className="gap-6 w-full">
                <View>
                  <Text className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2 px-1">Vehicle Plate Number</Text>
                  <View className="relative justify-center">
                    <View className="absolute left-4 z-10">
                      <Hash size={20} color={iconColor} />
                    </View>
                    <TextInput
                      className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-900/50 border-0 rounded-xl text-slate-900 dark:text-white font-semibold"
                      placeholder="ABC-1234"
                      placeholderTextColor={placeholderColor}
                      autoCapitalize="characters"
                    />
                  </View>
                </View>
                
                <View>
                  <Text className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2 px-1">Vehicle Model / Description</Text>
                  <View className="relative justify-center">
                    <View className="absolute left-4 z-10">
                      <Car size={20} color={iconColor} />
                    </View>
                    <TextInput
                      className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-900/50 border-0 rounded-xl text-slate-900 dark:text-white font-semibold"
                      placeholder="Tesla Model 3 (Black)"
                      placeholderTextColor={placeholderColor}
                    />
                  </View>
                </View>
              </View>

              {/* Fake Ticket Notches to mimic the web style */}
              <View className="absolute -bottom-3 -left-3 w-6 h-6 bg-background dark:bg-slate-900 rounded-full border border-slate-100 dark:border-slate-700" style={{ borderRightWidth: 1, borderTopWidth: 1, borderBottomWidth: 0, borderLeftWidth: 0, transform: [{ rotate: '45deg' }] }} />
              <View className="absolute -bottom-3 -right-3 w-6 h-6 bg-background dark:bg-slate-900 rounded-full border border-slate-100 dark:border-slate-700" style={{ borderLeftWidth: 1, borderTopWidth: 1, borderBottomWidth: 0, borderRightWidth: 0, transform: [{ rotate: '-45deg' }] }} />
            </View>

            <View className="p-8 gap-8 w-full">
              <View className="gap-6 w-full">
                <View>
                  <Text className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2 px-1">Estimated Duration (minutes)</Text>
                  <View className="relative justify-center">
                    <View className="absolute left-4 z-10">
                      <Clock size={20} color={iconColor} />
                    </View>
                    <TextInput
                      className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-900/50 border-0 rounded-xl text-slate-900 dark:text-white font-semibold"
                      placeholder="60"
                      keyboardType="numeric"
                      placeholderTextColor={placeholderColor}
                    />
                  </View>
                </View>
                
                <View>
                  <Text className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2 px-1">Payment Type</Text>
                  <View className="flex-row gap-3 w-full">
                    <TouchableOpacity 
                      onPress={() => onSelectPayment('cash')}
                      activeOpacity={0.7}
                      className={`flex-1 flex-row items-center justify-center gap-2 py-4 rounded-xl shadow-sm ${
                        paymentType === 'cash' 
                          ? 'bg-primary dark:bg-emerald-800' 
                          : 'bg-slate-100 dark:bg-slate-900'
                      }`}
                    >
                      <Banknote size={16} color={paymentType === 'cash' ? 'white' : (isDark ? '#64748b' : '#64748b')} />
                      <Text className={`font-bold text-sm ${paymentType === 'cash' ? 'text-white' : 'text-slate-500 dark:text-slate-400'}`}>Cash</Text>
                    </TouchableOpacity>

                    <TouchableOpacity 
                      onPress={() => onSelectPayment('transfer')}
                      activeOpacity={0.7}
                      className={`flex-1 flex-row items-center justify-center gap-2 py-4 rounded-xl shadow-sm ${
                        paymentType === 'transfer' 
                          ? 'bg-primary dark:bg-emerald-800' 
                          : 'bg-slate-100 dark:bg-slate-900'
                      }`}
                    >
                      <CreditCard size={16} color={paymentType === 'transfer' ? 'white' : (isDark ? '#64748b' : '#64748b')} />
                      <Text className={`font-bold text-sm ${paymentType === 'transfer' ? 'text-white' : 'text-slate-500 dark:text-slate-400'}`}>Transfer</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>

              <View className="pt-4">
                <TouchableOpacity
                  onPress={handleSubmit}
                  className="w-full bg-primary dark:bg-emerald-800 active:bg-emerald-900 py-5 rounded-2xl shadow-lg shadow-primary/20 flex-row items-center justify-center gap-3"
                >
                  <CheckCircle size={24} color="white" />
                  <Text className="text-white font-headline font-bold text-lg">Check-in Vehicle</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <BottomNav />
    </SafeAreaView>
  );
}
