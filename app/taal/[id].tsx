import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';
import { Typography } from '@/constants/Typography';
import { Theme } from '@/constants/Theme';
import { useTaalById } from '@/services/queries';
import { LoadingSkeleton } from '@/components/LoadingSkeleton';
import { NetworkError } from '@/components/NetworkError';
import { FavoriteButton } from '@/components/FavoriteButton';

export default function TaalDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  
  const { data: taal, isPending, isError, refetch } = useTaalById(id as string);

  if (isPending) {
    return (
      <SafeAreaView style={[styles.container, { padding: 20 }]}>
         <LoadingSkeleton />
         <LoadingSkeleton />
      </SafeAreaView>
    );
  }

  if (isError || !taal) {
    return <NetworkError onRetry={refetch} />;
  }

  // Helper to render the bols grid
  const renderBolsGrid = () => {
    if (!taal.bols) return null;
    
    // Split by | to get divisions
    const divisions = taal.bols.split('|').map(d => d.trim());
    let beatNumber = 1;
    
    return (
      <View style={styles.bolsContainer}>
        <Text style={styles.bolsSectionTitle}>Bols Structure</Text>
        <View style={styles.bolsGrid}>
          {divisions.map((div, i) => {
            const beats = div.split(' ').filter(b => b.trim().length > 0);
            return (
              <View key={i} style={styles.division}>
                <View style={styles.divisionNumbers}>
                  {beats.map((_, idx) => (
                    <Text key={idx} style={styles.beatNumberLabel}>{beatNumber++}</Text>
                  ))}
                </View>
                <View style={styles.divisionWords}>
                  {beats.map((beat, idx) => (
                    <Text key={idx} style={styles.beatWord}>{beat}</Text>
                  ))}
                </View>
                {i < divisions.length - 1 && <View style={styles.dividerBar} />}
              </View>
            );
          })}
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{taal.name}</Text>
        <FavoriteButton entity_type="taal" entity_id={id as string} />
      </View>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.beatBubble}>
          <Text style={styles.beatNum}>{taal.beat_count}</Text>
          <Text style={styles.beatLabel}>beats</Text>
        </View>
        
        {renderBolsGrid()}
        
        <View style={styles.descContainer}>
          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.description}>{taal.description}</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.cream },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
  },
  backBtn: { padding: 8 },
  headerTitle: { fontFamily: Typography.fontFamily.bold, fontSize: 18, color: Colors.textPrimary },
  content: { padding: 24, alignItems: 'center' },
  beatBubble: {
    width: 100, height: 100, borderRadius: 50,
    backgroundColor: Colors.indigo + '15',
    alignItems: 'center', justifyContent: 'center',
    marginBottom: 24,
    borderWidth: 2, borderColor: Colors.indigo + '30',
  },
  beatNum: { fontFamily: Typography.fontFamily.extraBold, fontSize: 32, color: Colors.indigo },
  beatLabel: { fontFamily: Typography.fontFamily.medium, fontSize: 14, color: Colors.indigo },
  
  descContainer: {
    width: '100%',
    marginTop: 16,
    padding: 20,
    backgroundColor: Colors.surface,
    borderRadius: Theme.radius.lg,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    ...Theme.shadow.sm,
  },
  sectionTitle: {
    fontFamily: Typography.fontFamily.bold,
    fontSize: 16,
    color: Colors.textPrimary,
    marginBottom: 8,
  },
  description: { 
    fontFamily: Typography.fontFamily.regular, 
    fontSize: 15, 
    color: Colors.textSecondary, 
    lineHeight: 24 
  },
  
  bolsContainer: {
    width: '100%',
    padding: 20,
    backgroundColor: Colors.surface,
    borderRadius: Theme.radius.lg,
    borderWidth: 1,
    borderColor: Colors.indigo + '40',
    marginBottom: 16,
    ...Theme.shadow.sm,
  },
  bolsSectionTitle: {
    fontFamily: Typography.fontFamily.bold,
    fontSize: 16,
    color: Colors.indigo,
    marginBottom: 12,
  },
  bolsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    alignItems: 'center',
  },
  division: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  divisionNumbers: {
    flexDirection: 'row',
    position: 'absolute',
    top: -20,
    width: '100%',
    justifyContent: 'space-around',
  },
  divisionWords: {
    flexDirection: 'row',
    paddingHorizontal: 8,
    paddingVertical: 10,
    backgroundColor: Colors.indigo + '10',
    borderRadius: Theme.radius.md,
    gap: 12,
    marginTop: 18,
  },
  beatNumberLabel: {
    fontFamily: Typography.fontFamily.bold,
    fontSize: 11,
    color: Colors.textMuted,
    textAlign: 'center',
    width: 24,
  },
  beatWord: {
    fontFamily: Typography.fontFamily.semiBold,
    fontSize: 16,
    color: Colors.textPrimary,
    width: 24,
    textAlign: 'center',
  },
  dividerBar: {
    width: 2,
    height: 30,
    backgroundColor: Colors.borderLight,
    marginHorizontal: 4,
    marginTop: 18,
  }
});

