import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';
import { Typography } from '@/constants/Typography';
import { useArtistById } from '@/services/queries';
import { LoadingSkeleton } from '@/components/LoadingSkeleton';
import { NetworkError } from '@/components/NetworkError';
import { FavoriteButton } from '@/components/FavoriteButton';
import { getArtistImage } from '@/constants/Images';

export default function ArtistDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  
  const { data: artist, isPending, isError, refetch } = useArtistById(id as string);

  if (isPending) {
    return (
      <SafeAreaView style={[styles.container, { padding: 20 }]}>
         <LoadingSkeleton />
         <LoadingSkeleton />
      </SafeAreaView>
    );
  }

  if (isError || !artist) {
    return <NetworkError onRetry={refetch} />;
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{artist.name}</Text>
        <FavoriteButton entity_type="artist" entity_id={id as string} />
      </View>
      <ScrollView contentContainerStyle={styles.content}>
        <Image source={getArtistImage(artist.image_url)} style={styles.heroImage} resizeMode="cover" />
        <Text style={styles.bio}>{artist.bio}</Text>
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
    width: 200,
    height: 200,
    borderRadius: 100,
    marginBottom: 24,
    borderWidth: 2,
    borderColor: Colors.gold,
  },
  bio: { fontFamily: Typography.fontFamily.regular, fontSize: 16, color: Colors.textSecondary, lineHeight: 24, textAlign: 'center' },
});
