import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';
import { Typography } from '@/constants/Typography';
import { useInstrumentById } from '@/services/queries';
import { LoadingSkeleton } from '@/components/LoadingSkeleton';
import { NetworkError } from '@/components/NetworkError';
import { FavoriteButton } from '@/components/FavoriteButton';
import { getInstrumentImage } from '@/constants/Images';

export default function InstrumentDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  
  const { data: instrument, isPending, isError, refetch } = useInstrumentById(id as string);

  if (isPending) {
    return (
      <SafeAreaView style={[styles.container, { padding: 20 }]}>
         <LoadingSkeleton />
         <LoadingSkeleton />
      </SafeAreaView>
    );
  }

  if (isError || !instrument) {
    return <NetworkError onRetry={refetch} />;
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{instrument.name}</Text>
        <FavoriteButton entity_type="instrument" entity_id={id as string} />
      </View>
      <ScrollView contentContainerStyle={styles.content}>
        <Image source={getInstrumentImage(instrument.image_url)} style={styles.heroImage} resizeMode="cover" />
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{instrument.category}</Text>
        </View>
        <Text style={styles.description}>{instrument.description}</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.cream },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    padding: 16, borderBottomWidth: 1, borderBottomColor: Colors.borderLight,
  },
  backBtn: { padding: 8 },
  headerTitle: { fontFamily: Typography.fontFamily.bold, fontSize: 18, color: Colors.textPrimary },
  content: { padding: 24, alignItems: 'center' },
  heroImage: {
    width: '100%',
    height: 220,
    borderRadius: 20,
    marginBottom: 24,
  },
  badge: {
    backgroundColor: Colors.maroon, paddingHorizontal: 16, paddingVertical: 8,
    borderRadius: 20, marginBottom: 24,
  },
  badgeText: { color: Colors.cream, fontFamily: Typography.fontFamily.bold, fontSize: 14 },
  description: { fontFamily: Typography.fontFamily.regular, fontSize: 16, color: Colors.textSecondary, textAlign: 'center', lineHeight: 24 },
});
