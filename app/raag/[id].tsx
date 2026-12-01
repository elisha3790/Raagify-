import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';
import { Typography } from '@/constants/Typography';
import { Theme } from '@/constants/Theme';
import { useRaagById } from '@/services/queries';
import { LoadingSkeleton } from '@/components/LoadingSkeleton';
import { NetworkError } from '@/components/NetworkError';
import { FavoriteButton } from '@/components/FavoriteButton';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

function DetailSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {children}
    </View>
  );
}

export default function RaagDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  
  const { data: raag, isPending, isError, refetch } = useRaagById(id as string);
  // Favorite state is managed by FavoriteButton + React Query
  const [isPlaying, setIsPlaying] = useState(false);

  if (isPending) {
    return (
      <SafeAreaView style={[styles.container, { padding: 20 }]}>
         <LoadingSkeleton />
         <LoadingSkeleton />
      </SafeAreaView>
    );
  }

  if (isError || !raag) {
    return <NetworkError onRetry={refetch} />;
  }

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Hero Section */}
        <View style={styles.heroWrap}>
          <Image source={{ uri: 'https://images.unsplash.com/photo-1516280440502-868516ee7175?w=800' }} style={styles.heroImg} resizeMode="cover" />
          <LinearGradient
            colors={['rgba(0,0,0,0.5)', 'rgba(0,0,0,0)', 'rgba(26,10,18,0.95)']}
            style={StyleSheet.absoluteFill}
          />
          
          <SafeAreaView edges={['top']} style={styles.headerBar}>
            <TouchableOpacity style={styles.navBtn} onPress={() => router.back()}>
              <Ionicons name="arrow-back" size={24} color={Colors.cream} />
            </TouchableOpacity>
            <FavoriteButton entity_type="raag" entity_id={id as string} size={24} />
          </SafeAreaView>

          <View style={styles.heroInfo}>
            <View style={styles.badgeRow}>
              <View style={styles.badge}>
                <Ionicons name="time-outline" size={12} color={Colors.gold} />
                <Text style={styles.badgeText}>{raag.time_of_day}</Text>
              </View>
              <View style={[styles.badge, { backgroundColor: 'rgba(109,33,60,0.6)', borderColor: Colors.maroon }]}>
                <Text style={styles.badgeText}>{raag.thaat} Thaat</Text>
              </View>
            </View>
            <Text style={styles.title}>{raag.name}</Text>
            <Text style={styles.hindiTitle}>{raag.hindi_name} · {raag.mood}</Text>
          </View>
        </View>

        <View style={styles.contentWrap}>
          {/* Quick Stats */}
          <View style={styles.quickStatsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Vadi</Text>
              <Text style={styles.statValue}>{raag.vadi}</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Samvadi</Text>
              <Text style={styles.statValue}>{raag.samvadi}</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Difficulty</Text>
              <Text style={styles.statValue}>Intermediate</Text>
            </View>
          </View>

          {/* Description */}
          <DetailSection title="About this Raag">
            <Text style={styles.description}>{raag.description}</Text>
          </DetailSection>

          {/* Swara Structure */}
          <DetailSection title="Swara Structure">
            <View style={styles.swaraCard}>
              <View style={styles.swaraRow}>
                <Text style={styles.swaraLabel}>Aroha</Text>
                <Text style={styles.swaraValue}>{raag.aroha}</Text>
              </View>
              <View style={styles.swaraDivider} />
              <View style={styles.swaraRow}>
                <Text style={styles.swaraLabel}>Avaroha</Text>
                <Text style={styles.swaraValue}>{raag.avaroha}</Text>
              </View>
              <View style={styles.swaraDivider} />
              <View style={styles.swaraRow}>
                <Text style={styles.swaraLabel}>Pakad</Text>
                <Text style={styles.swaraValue}>{raag.pakad}</Text>
              </View>
            </View>
          </DetailSection>

          {/* Audio Player UI */}
          <View style={styles.playerCard}>
            <LinearGradient
              colors={[Colors.maroon, Colors.maroonDark]}
              style={[StyleSheet.absoluteFill, { borderRadius: Theme.radius.xl }]}
            />
            <View style={styles.playerTop}>
              <Ionicons name="musical-notes" size={24} color={Colors.gold} />
              <View style={styles.playerInfo}>
                <Text style={styles.playerTitle}>{raag.name} Aalap</Text>
                <Text style={styles.playerSub}>Various Artists</Text>
              </View>
            </View>
            
            <View style={styles.scrubberWrap}>
              <View style={styles.scrubberBg}>
                <View style={[styles.scrubberFill, { width: isPlaying ? '40%' : '0%' }]} />
              </View>
              <View style={styles.timeRow}>
                <Text style={styles.timeText}>{isPlaying ? '0:45' : '0:00'}</Text>
                <Text style={styles.timeText}>2:45</Text>
              </View>
            </View>

            <View style={styles.playerControls}>
              <Ionicons name="play-back" size={24} color={Colors.cream} />
              <TouchableOpacity
                style={styles.playBtn}
                onPress={() => setIsPlaying(!isPlaying)}
              >
                <Ionicons name={isPlaying ? 'pause' : 'play'} size={28} color={Colors.maroon} style={{ marginLeft: isPlaying ? 0 : 3 }} />
              </TouchableOpacity>
              <Ionicons name="play-forward" size={24} color={Colors.cream} />
            </View>
          </View>

          {/* Ask AI Guru */}
          <TouchableOpacity style={styles.aiBtn} onPress={() => router.push('/aiguru')}>
            <LinearGradient
              colors={[Colors.surface, Colors.creamDark]}
              style={styles.aiBtnGradient}
            >
              <Ionicons name="sparkles" size={24} color={Colors.gold} />
              <View style={styles.aiBtnInfo}>
                <Text style={styles.aiBtnTitle}>Ask AI Guru about {raag.name}</Text>
                <Text style={styles.aiBtnSub}>Get detailed analysis and variations</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={Colors.textMuted} />
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.cream },
  scrollContent: { paddingBottom: 40 },

  heroWrap: {
    height: 360,
    position: 'relative',
  },
  heroImg: { width: '100%', height: '100%' },
  headerBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 10,
  },
  navBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0,0,0,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroInfo: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 24,
  },
  badgeRow: { flexDirection: 'row', gap: 8, marginBottom: 12 },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(212,175,55,0.25)',
    borderWidth: 1,
    borderColor: 'rgba(212,175,55,0.6)',
    borderRadius: Theme.radius.full,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  badgeText: {
    fontFamily: Typography.fontFamily.bold,
    fontSize: 10,
    color: Colors.gold,
    letterSpacing: 0.5,
  },
  title: {
    fontFamily: Typography.fontFamily.extraBold,
    fontSize: 34,
    color: Colors.cream,
    marginBottom: 4,
  },
  hindiTitle: {
    fontFamily: Typography.fontFamily.medium,
    fontSize: 14,
    color: 'rgba(255,248,231,0.8)',
  },

  contentWrap: {
    padding: 24,
    borderTopLeftRadius: Theme.radius['2xl'],
    borderTopRightRadius: Theme.radius['2xl'],
    backgroundColor: Colors.cream,
    marginTop: -20,
  },

  quickStatsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: Theme.radius.xl,
    paddingVertical: 16,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    marginBottom: 28,
    ...Theme.shadow.sm,
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: Colors.borderLight,
  },
  statLabel: {
    fontFamily: Typography.fontFamily.medium,
    fontSize: 11,
    color: Colors.textMuted,
  },
  statValue: {
    fontFamily: Typography.fontFamily.bold,
    fontSize: 14,
    color: Colors.maroon,
  },

  section: { marginBottom: 28 },
  sectionTitle: {
    fontFamily: Typography.fontFamily.bold,
    fontSize: 18,
    color: Colors.textPrimary,
    marginBottom: 14,
  },
  description: {
    fontFamily: Typography.fontFamily.regular,
    fontSize: 15,
    lineHeight: 24,
    color: Colors.textSecondary,
  },

  swaraCard: {
    backgroundColor: Colors.surface,
    borderRadius: Theme.radius.xl,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    padding: 16,
  },
  swaraRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  swaraLabel: {
    fontFamily: Typography.fontFamily.medium,
    fontSize: 14,
    color: Colors.textMuted,
    width: 80,
  },
  swaraValue: {
    flex: 1,
    fontFamily: Typography.fontFamily.bold,
    fontSize: 16,
    color: Colors.indigo,
    textAlign: 'right',
  },
  swaraDivider: {
    height: 1,
    backgroundColor: Colors.borderLight,
  },

  playerCard: {
    borderRadius: Theme.radius.xl,
    padding: 20,
    marginBottom: 24,
    ...Theme.shadow.md,
  },
  playerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 20,
  },
  playerInfo: { flex: 1 },
  playerTitle: {
    fontFamily: Typography.fontFamily.bold,
    fontSize: 16,
    color: Colors.cream,
    marginBottom: 2,
  },
  playerSub: {
    fontFamily: Typography.fontFamily.regular,
    fontSize: 12,
    color: 'rgba(255,248,231,0.7)',
  },
  scrubberWrap: { marginBottom: 16 },
  scrubberBg: {
    height: 6,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 3,
    marginBottom: 8,
  },
  scrubberFill: {
    height: '100%',
    backgroundColor: Colors.gold,
    borderRadius: 3,
  },
  timeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  timeText: {
    fontFamily: Typography.fontFamily.medium,
    fontSize: 11,
    color: 'rgba(255,255,255,0.6)',
  },
  playerControls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 32,
  },
  playBtn: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.gold,
    alignItems: 'center',
    justifyContent: 'center',
  },

  aiBtn: {
    borderRadius: Theme.radius.xl,
    overflow: 'hidden',
    ...Theme.shadow.sm,
  },
  aiBtnGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 14,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    borderRadius: Theme.radius.xl,
  },
  aiBtnInfo: { flex: 1 },
  aiBtnTitle: {
    fontFamily: Typography.fontFamily.bold,
    fontSize: 15,
    color: Colors.maroon,
    marginBottom: 2,
  },
  aiBtnSub: {
    fontFamily: Typography.fontFamily.regular,
    fontSize: 12,
    color: Colors.textMuted,
  },
});
