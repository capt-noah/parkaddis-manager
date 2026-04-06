import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, RefreshControl } from 'react-native';
import { useRouter } from 'expo-router';
import { 
  TrendingUp, 
  Car, 
  ArrowRight, 
  Clock, 
  CreditCard, 
  CheckCircle2, 
  QrCode 
} from 'lucide-react-native';
import TopBar from '../components/TopBar';
import BottomNav from '../components/BottomNav';
import TicketCard from '../components/TicketCard';
import BottomSheet from '../components/BottomSheet';
import { DashboardSkeleton } from '../components/Skeleton';
import { SafeAreaView } from 'react-native-safe-area-context';

interface Session {
  plate: string;
  duration: string;
  accrued: string;
  status: 'active' | 'completed';
  paid: boolean;
}

export default function Dashboard() {
  const router = useRouter();
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [selectedSession, setSelectedSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

  const handleCheckoutClick = (session: Session) => {
    setSelectedSession(session);
    setIsCheckoutOpen(true);
  };

  const activeSessions: Session[] = [
    { plate: "AA 3-28941", duration: "02h 45m", accrued: "110", status: "active", paid: true },
    { plate: "OR B-90112", duration: "00h 15m", accrued: "25", status: "active", paid: true },
  ];

  return (
    <SafeAreaView className="flex-1 bg-background dark:bg-slate-900" edges={['top']}>
      <TopBar />
      
      {isLoading ? (
        <DashboardSkeleton />
      ) : (
        <ScrollView 
          className="flex-1 px-6 w-full"
          contentContainerStyle={{ paddingBottom: 100 }}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl 
              refreshing={refreshing} 
              onRefresh={onRefresh} 
              tintColor="#064e3b"
            />
          }
        >

          <View className="mb-8">
            {/* Welcome Text */}
            <View className="mb-6 mt-4">
              <Text className="text-3xl font-headline font-bold text-slate-900 dark:text-white">Welcome Back,</Text>
              <Text className="text-slate-500 dark:text-slate-400 font-medium">Bole District Terminal Manager</Text>
            </View>


            {/* Current Occupancy */}
            <View className="bg-primary rounded-[32px] p-6 shadow-lg overflow-hidden mb-4 relative">
              <View className="relative z-10 w-full">
                <Text className="text-[10px] font-bold text-white uppercase tracking-widest opacity-80 mb-2">Current Occupancy</Text>
                <View className="flex-row items-baseline gap-2">
                  <Text className="text-5xl font-headline font-extrabold text-white">82%</Text>
                  <View className="flex-row items-center bg-white/10 px-2 py-1 rounded-full">
                    <TrendingUp size={16} color="#6ee7b7" />
                    <Text className="text-emerald-300 text-xs font-bold ml-1">+5%</Text>
                  </View>
                </View>
                <View className="mt-4 w-full bg-white/20 h-1.5 rounded-full overflow-hidden">
                  <View className="bg-white h-full w-[82%] rounded-full" />
                </View>
              </View>
              <View className="absolute -right-4 -bottom-4 opacity-10">
                <Text className="text-[120px] font-extrabold text-white">P</Text>
              </View>
            </View>

            {/* Split Stats */}
            <View className="flex-row gap-4 w-full">
              <View className="bg-white dark:bg-slate-800 rounded-[24px] p-5 border border-slate-100 dark:border-slate-700 flex-1 shadow-sm">
                <Text className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-2">Total Revenue</Text>
                <Text className="text-xl font-headline font-bold text-slate-900 dark:text-white">ETB 14.2k</Text>
                <Text className="text-[10px] text-primary dark:text-emerald-500 font-bold mt-1">Today</Text>
              </View>

              <View className="bg-white dark:bg-slate-800 rounded-[24px] p-5 border border-slate-100 dark:border-slate-700 flex-1 shadow-sm">
                <Text className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-2">Available Slots</Text>
                <Text className="text-xl font-headline font-bold text-slate-900 dark:text-white">34</Text>
                <Text className="text-[10px] text-tertiary dark:text-amber-500 font-bold mt-1">Critical Low</Text>
              </View>
            </View>
          </View>

          {/* Live Feed */}
          <View className="flex-row justify-between items-end mb-4">
            <View>
              <Text className="text-xl font-headline font-bold text-slate-900 dark:text-white">Live Feed</Text>
              <Text className="text-xs text-slate-500 dark:text-slate-400">Monitoring active sessions</Text>
            </View>
            <TouchableOpacity 
              onPress={() => router.push('/sessions')}
              className="flex-row items-center bg-primary/5 dark:bg-primary/10 px-3 py-1.5 rounded-xl"
            >
              <Text className="text-primary dark:text-emerald-500 text-[10px] font-bold uppercase tracking-wider">View All</Text>
              <ArrowRight size={12} color="#064e3b" className="ml-1" />
            </TouchableOpacity>
          </View>

          <View className="gap-4 w-full">
            {activeSessions.map((session, idx) => (
              <TicketCard 
                key={idx}
                title={session.plate} 
                subtitle="Plate Number" 
                icon={Car} 
                status={session.status}
              >
                <View className="flex-row justify-between items-center w-full">
                  <View className="flex-row gap-6">
                    <View>
                      <Text className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">Duration</Text>
                      <Text className="text-sm font-semibold text-slate-900 dark:text-white">{session.duration}</Text>
                    </View>
                    <View>
                      <Text className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">Accrued</Text>
                      <Text className="text-sm font-semibold text-slate-900 dark:text-white">ETB {session.accrued}</Text>
                    </View>
                  </View>
                  <TouchableOpacity 
                    onPress={() => handleCheckoutClick(session)}
                    className="bg-primary dark:bg-emerald-800 px-4 py-2 rounded-lg items-center justify-center active:opacity-80 shadow-md shadow-primary/20"
                  >
                    <Text className="text-white text-xs font-bold uppercase tracking-wide">Check-out</Text>
                  </TouchableOpacity>
                </View>
              </TicketCard>
            ))}
          </View>
        </ScrollView>
      )}

      {/* Checkout Bottom Sheet */}
      <BottomSheet
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        title="Vehicle Check-out"
        subtitle="Confirm final payment and exit"
      >
        {selectedSession && (
          <View className="gap-6 mt-4 w-full">
            <View className="bg-slate-50 dark:bg-slate-800 rounded-3xl p-6 border border-slate-100 dark:border-slate-700 w-full shadow-sm">
              <View className="flex-row items-center gap-4 mb-6">
                <View className="w-14 h-14 bg-white dark:bg-slate-700 rounded-2xl items-center justify-center shadow-sm">
                  <Car size={32} color="#064e3b" />
                </View>
                <View>
                  <Text className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">Plate Number</Text>
                  <Text className="text-2xl font-headline font-bold text-slate-900 dark:text-white">{selectedSession.plate}</Text>
                </View>
              </View>

              <View className="flex-row gap-4 w-full">
                <View className="bg-white dark:bg-slate-700 p-4 rounded-2xl border border-slate-100 dark:border-slate-600 flex-1">
                  <View className="flex-row items-center gap-1 mb-1">
                    <Clock size={14} color="#94a3b8" />
                    <Text className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">Duration</Text>
                  </View>
                  <Text className="text-lg font-bold text-slate-900 dark:text-white">{selectedSession.duration}</Text>
                </View>
                <View className="bg-white dark:bg-slate-700 p-4 rounded-2xl border border-slate-100 dark:border-slate-600 flex-1">
                  <View className="flex-row items-center gap-1 mb-1">
                    <CreditCard size={14} color="#94a3b8" />
                    <Text className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">Rate</Text>
                  </View>
                  <Text className="text-lg font-bold text-slate-900 dark:text-white">40 ETB/hr</Text>
                </View>
              </View>

              <View className="mt-6 pt-6 w-full border-t border-dashed border-slate-200 dark:border-slate-600">
                <View className="flex-row justify-between items-center w-full">
                  <Text className="text-slate-500 dark:text-slate-400 font-medium">Total Fee</Text>
                  <Text className="text-3xl font-headline font-extrabold text-primary dark:text-emerald-500">ETB {selectedSession.accrued}</Text>
                </View>
              </View>
            </View>

            <View className="gap-3 w-full">
              <TouchableOpacity 
                onPress={() => {
                  setIsCheckoutOpen(false);
                  router.push('/checkout-success');
                }}
                className="w-full bg-primary dark:bg-emerald-800 py-5 rounded-2xl items-center justify-center flex-row gap-2 active:opacity-80 shadow-lg shadow-primary/20"
              >
                <CheckCircle2 size={24} color="white" />
                <Text className="text-white font-headline font-bold uppercase tracking-widest">Confirm</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                onPress={() => setIsCheckoutOpen(false)}
                className="w-full bg-slate-100 dark:bg-slate-700 py-4 rounded-2xl items-center justify-center active:bg-slate-200 dark:active:bg-slate-600"
              >
                <Text className="text-slate-600 dark:text-slate-300 font-headline font-bold uppercase tracking-widest">Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </BottomSheet>

      <BottomNav />
    </SafeAreaView>
  );
}
