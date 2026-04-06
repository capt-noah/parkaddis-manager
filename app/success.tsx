import React from 'react';
import { View, Text, TouchableOpacity, Image, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { CheckCircle, QrCode, Car, MapPin, Printer, ArrowLeft } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Success() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top', 'bottom']}>
      {/* Top Bar */}
      <View className="px-6 py-4 flex-row items-center gap-4 border-b border-slate-100 z-50">
        <TouchableOpacity
          onPress={() => router.push('/dashboard')}
          className="p-2 -mx-2 rounded-full active:bg-slate-100"
        >
          <ArrowLeft size={24} color="#064e3b" />
        </TouchableOpacity>
        <Text className="font-headline font-bold tracking-tight text-2xl text-primary">Check-in Success</Text>
      </View>

      <ScrollView 
        contentContainerStyle={{ alignItems: 'center', padding: 24, paddingBottom: 60 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="w-full max-w-2xl items-center">
          {/* Success Icon */}
          <View className="relative mb-8 mt-4">
            <View className="w-24 h-24 bg-white rounded-full items-center justify-center shadow-sm">
              <View className="w-20 h-20 bg-emerald-50 rounded-full items-center justify-center">
                <CheckCircle size={48} color="#064e3b" />
              </View>
            </View>
            <View className="absolute -top-1 -right-1">
              <View className="w-4 h-4 bg-emerald-500 rounded-full border border-white" />
            </View>
          </View>

          <View className="items-center mb-10">
            <Text className="text-2xl font-headline font-bold text-slate-900 mb-2 tracking-tight">Vehicle Checked In</Text>
            <Text className="text-slate-500 font-medium text-center">The vehicle has been successfully assigned to a spot.</Text>
          </View>

          {/* Ticket Card */}
          <View className="w-full bg-white rounded-[32px] shadow-sm border border-slate-100 overflow-hidden">
            {/* Ticket Header */}
            <View className="p-8 pb-6">
              <View className="flex-row justify-between items-start mb-4">
                <View>
                  <Text className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">PLATE NUMBER</Text>
                  <Text className="text-3xl font-extrabold tracking-tight text-primary font-headline">AA 3-28941</Text>
                </View>
                <View className="bg-primary/5 p-3 rounded-2xl">
                  <QrCode size={32} color="#064e3b" />
                </View>
              </View>
              <View className="flex-row items-center gap-3 bg-slate-50 px-4 py-3 rounded-2xl border border-slate-100">
                <Car size={24} color="#064e3b" />
                <View>
                  <Text className="text-[10px] font-bold uppercase tracking-wider text-slate-400">ASSIGNED SLOT</Text>
                  <Text className="text-lg font-headline font-bold text-slate-900">Slot A-04</Text>
                </View>
              </View>
            </View>

            {/* Perforation Line */}
            <View className="relative h-6 flex-row items-center overflow-hidden w-full">
              <View className="w-full absolute" style={{ height: 1, borderWidth: 1, borderTopColor: 'transparent', borderBottomColor: '#f1f5f9', borderStyle: 'dashed' }} />
              <View className="absolute w-6 h-6 bg-background rounded-full -left-3 top-0" />
              <View className="absolute w-6 h-6 bg-background rounded-full -right-3 top-0" />
            </View>

            {/* Ticket Details */}
            <View className="p-8 pt-6 flex-row justify-between w-full">
              <View>
                <Text className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">VEHICLE</Text>
                <Text className="text-sm font-bold text-slate-900">Tesla Model 3</Text>
                <Text className="text-[12px] font-medium text-slate-500 mt-0.5">Color: Black</Text>
              </View>
              <View className="items-end">
                <Text className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">ENTRY TIME</Text>
                <Text className="text-sm font-bold text-slate-900">10:45 AM</Text>
                <Text className="text-[12px] font-medium text-slate-500 mt-0.5">Today, Oct 24</Text>
              </View>
            </View>

            {/* Map Preview */}
            <View className="h-24 bg-slate-50 w-full relative overflow-hidden">
              <Image
                source={{ uri: "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" }}
                className="w-full h-full opacity-20"
                style={{ tintColor: 'gray' }}
              />
              <View className="absolute inset-0 items-center justify-center">
                <View className="px-4 py-1.5 bg-white shadow-sm rounded-full flex-row items-center gap-1.5 border border-primary/10">
                  <MapPin size={12} color="#064e3b" />
                  <Text className="text-[10px] font-bold text-primary">SECTION A, LEVEL 1</Text>
                </View>
              </View>
            </View>
          </View>

          {/* Action Buttons */}
          <View className="w-full mt-12 gap-4">
            <TouchableOpacity className="w-full bg-primary py-4 rounded-xl flex-row items-center justify-center gap-3 active:opacity-80 shadow-lg shadow-primary/20">
              <Printer size={20} color="white" />
              <Text className="text-white font-headline font-bold text-base">Print Entry Ticket</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => router.push('/dashboard')}
              className="w-full bg-transparent py-4 rounded-xl flex-row items-center justify-center gap-2 active:bg-emerald-50"
            >
              <Text className="text-primary font-headline font-bold text-base">Back to Dashboard</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
