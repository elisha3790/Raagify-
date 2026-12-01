import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Image,
  Dimensions,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Colors } from '@/constants/Colors';
import { Typography } from '@/constants/Typography';
import { Theme } from '@/constants/Theme';
import { useRaags, useTaals } from '@/services/queries';
import { LoadingSkeleton } from '@/components/LoadingSkeleton';
import { NetworkError } from '@/components/NetworkError';
import { getRaagImage } from '@/constants/Images';
import type { Raag, Taal } from '@/services/queries';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_WIDTH = SCREEN_WIDTH * 0.62;

// ─── Header ─────────────────────────────────────────────────────────────────
function HomeHeader() {
  const router = useRouter();
  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? 'Good Morning' : hour < 17 ? 'Good Afternoon' : 'Good Evening';
  const greetingHindi =
    hour < 12 ? 'शुभ प्रभात' : hour < 17 ? 'शुभ अपराह्न' : 'शुभ संध्या';

  return (
    <View style={styles.header}>
      <View style={styles.headerLeft}>
        <View style={styles.avatarContainer}>
          <Text style={styles.avatarText}>A</Text>
        </View>
        <View>
          <Text style={styles.greetingHindi}>{greetingHindi}</Text>
          <Text style={styles.greetingText}>{greeting}, Arjun 🙏</Text>
        </View>
      </View>
      <TouchableOpacity style={styles.notifButton} onPress={() => {}}>
        <Ionicons name="notifications-outline" size={22} color={Colors.maroon} />
        <View style={styles.notifDot} />
      </TouchableOpacity>
    </View>
  );
}

// ─── Search Bar ──────────────────────────────────────────────────────────────
function SearchBar() {
  const router = useRouter();
  return (
    <TouchableOpacity
      style={styles.searchBar}
      onPress={() => router.push('/search')}
      activeOpacity={0.8}
    >
      <Ionicons name="search-outline" size={18} color={Colors.textMuted} />
      <Text style={styles.searchPlaceholder}>
        Search Raags, Taals, Instruments...
      </Text>
      <Ionicons name="mic-outline" size={18} color={Colors.maroon} />
    </TouchableOpacity>
  );
}

// ─── Hero Banner ─────────────────────────────────────────────────────────────
function HeroBanner() {
  const router = useRouter();
  return (
    <View style={styles.heroBanner}>
      <Image
        source={{ uri: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80' }}
        style={styles.heroImage}
        resizeMode="cover"
      />
      <LinearGradient
        colors={['rgba(0,0,0,0.05)', 'rgba(109,33,60,0.88)']}
        style={StyleSheet.absoluteFill}
      />
      <View style={styles.heroContent}>
        <View style={styles.heroBadge}>
          <Ionicons name="sparkles" size={12} color={Colors.gold} />
          <Text style={styles.heroBadgeText}>AI POWERED</Text>
        </View>
        <Text style={styles.heroTitle}>Discover the World of{'\n'}Indian Classical Music</Text>
        <Text style={styles.heroSubtitle}>
          Raags • Taals • Instruments • Artists
        </Text>
        <TouchableOpacity style={styles.heroBtn} onPress={() => router.push('/explore')}>
          <Text style={styles.heroBtnText}>Start Exploring</Text>
          <Ionicons name="arrow-forward" size={16} color={Colors.maroon} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

// ─── Quick Actions ────────────────────────────────────────────────────────────
const QUICK_ACTIONS = [
  { id: 'raags', label: 'Explore\nRaags', icon: 'musical-notes', color: Colors.maroon, route: '/explore' },
  { id: 'taals', label: 'Explore\nTaals', icon: 'radio', color: Colors.indigo, route: '/explore' },
  { id: 'ai', label: 'AI\nGuru', icon: 'sparkles', color: '#2E7D32', route: '/ai' },
  { id: 'voice', label: 'Voice\nSearch', icon: 'mic', color: '#6A1B9A', route: '/search' },
  { id: 'fav', label: 'My\nFavorites', icon: 'heart', color: '#B71C1C', route: '/library' },
  { id: 'learn', label: 'Learn\nToday', icon: 'school', color: '#E65100', route: '/explore' },
];

function QuickActions() {
  const router = useRouter();
  return (
    <View style={styles.sectionContainer}>
      <SectionHeader title="Quick Actions" />
      <View style={styles.quickGrid}>
        {QUICK_ACTIONS.map((action) => (
          <TouchableOpacity
            key={action.id}
            style={styles.quickItem}
            onPress={() => router.push(action.route as any)}
            activeOpacity={0.75}
          >
            <View style={[styles.quickIconBg, { backgroundColor: action.color + '15' }]}>
              <Ionicons name={action.icon as any} size={22} color={action.color} />
            </View>
            <Text style={styles.quickLabel}>{action.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

// ─── Section Header ───────────────────────────────────────────────────────────
function SectionHeader({ title, onSeeAll }: { title: string; onSeeAll?: () => void }) {
  return (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {onSeeAll && (
        <TouchableOpacity onPress={onSeeAll}>
          <Text style={styles.seeAll}>See all</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

// ─── Raag Card ────────────────────────────────────────────────────────────────
function RaagCard({ raag }: { raag: Raag }) {
  const router = useRouter();
  const [isFav, setIsFav] = useState(false);
  return (
    <TouchableOpacity
      style={styles.raagCard}
      onPress={() => router.push(`/raag/${raag.id}` as any)}
      activeOpacity={0.9}
    >
      <Image source={getRaagImage(raag.image_url)} style={styles.raagCardImage} resizeMode="cover" />
      <LinearGradient
        colors={['transparent', 'rgba(26,10,18,0.92)']}
        style={styles.raagCardGradient}
      />
      <TouchableOpacity
        style={styles.favBtn}
        onPress={() => setIsFav(!isFav)}
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
      >
        <Ionicons
          name={isFav ? 'heart' : 'heart-outline'}
          size={18}
          color={isFav ? '#FF6B6B' : Colors.cream}
        />
      </TouchableOpacity>
      <View style={styles.raagCardContent}>
        <View style={styles.raagTimeBadge}>
          <Ionicons name="time-outline" size={10} color={Colors.gold} />
          <Text style={styles.raagTimeBadgeText}>{raag.time_of_day}</Text>
        </View>
        <Text style={styles.raagCardName}>{raag.name}</Text>
        <Text style={styles.raagCardThaat}>{raag.thaat} Thaat · {raag.mood}</Text>
      </View>
    </TouchableOpacity>
  );
}

// ─── Taal Card ────────────────────────────────────────────────────────────────
function TaalCard({ taal }: { taal: Taal }) {
  return (
    <TouchableOpacity style={styles.taalCard} activeOpacity={0.85}>
      <View style={styles.taalLeft}>
        <View style={styles.taalBeatCircle}>
          <Text style={styles.taalBeatNum}>{taal.beat_count}</Text>
          <Text style={styles.taalBeatLabel}>beats</Text>
        </View>
      </View>
      <View style={styles.taalInfo}>
        <Text style={styles.taalName}>{taal.name}</Text>
        <Text style={styles.taalDesc} numberOfLines={2}>{taal.description}</Text>
      </View>
      <Ionicons name="chevron-forward" size={18} color={Colors.textMuted} />
    </TouchableOpacity>
  );
}

// ─── Continue Learning ────────────────────────────────────────────────────────
function ContinueLearning({ raags }: { raags: Raag[] }) {
  const router = useRouter();
  const items = raags.slice(0, 3);
  const progress = [0.65, 0.30, 0.10];
  return (
    <View style={styles.sectionContainer}>
      <SectionHeader title="Continue Learning" />
      {items.map((raag, i) => (
        <TouchableOpacity
          key={raag.id}
          style={styles.continueCard}
          onPress={() => router.push(`/raag/${raag.id}` as any)}
          activeOpacity={0.85}
        >
          <Image source={getRaagImage(raag.image_url)} style={styles.continueThumbnail} resizeMode="cover" />
          <View style={styles.continueInfo}>
            <Text style={styles.continueName}>{raag.name}</Text>
            <Text style={styles.continueSub}>{raag.thaat} Thaat · {raag.time_of_day}</Text>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${progress[i] * 100}%` as any }]} />
            </View>
            <Text style={styles.progressText}>{Math.round(progress[i] * 100)}% complete</Text>
          </View>
          <Ionicons name="play-circle" size={32} color={Colors.maroon} />
        </TouchableOpacity>
      ))}
    </View>
  );
}

export default function HomeScreen() {
  const router = useRouter();
  const { data: raagsData, isPending: raagsLoading, isError: raagsError, refetch: refetchRaags } = useRaags(0, 5);
  const { data: taalsData, isPending: taalsLoading, isError: taalsError, refetch: refetchTaals } = useTaals(0, 4);

  const raags = raagsData?.data || [];
  const taals = taalsData?.data || [];

  if (raagsError || taalsError) {
    return <NetworkError onRetry={() => { refetchRaags(); refetchTaals(); }} />;
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        style={styles.scroll}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <HomeHeader />
        <SearchBar />
        <HeroBanner />
        <QuickActions />

        {/* Popular Raags */}
        <View style={styles.sectionContainer}>
          <SectionHeader title="Popular Raags" onSeeAll={() => router.push('/explore')} />
          {raagsLoading ? (
            <LoadingSkeleton />
          ) : (
            <FlatList
              data={raags}
              horizontal
              showsHorizontalScrollIndicator={false}
              keyExtractor={(item) => item.id}
              contentContainerStyle={styles.horizontalList}
              renderItem={({ item }) => <RaagCard raag={item} />}
            />
          )}
        </View>

        {/* Popular Taals */}
        <View style={styles.sectionContainer}>
          <SectionHeader title="Popular Taals" onSeeAll={() => router.push('/explore')} />
          {taalsLoading ? (
            <LoadingSkeleton />
          ) : (
            taals.map((taal) => (
              <TaalCard key={taal.id} taal={taal} />
            ))
          )}
        </View>

        {!raagsLoading && raags.length > 0 && <ContinueLearning raags={raags} />}

        {/* Daily Wisdom */}
        <View style={[styles.sectionContainer, { marginBottom: 24 }]}>
          <LinearGradient
            colors={[Colors.maroon, Colors.maroonDark]}
            style={styles.wisdomCard}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <View style={styles.wisdomTop}>
              <Ionicons name="sparkles" size={16} color={Colors.gold} />
              <Text style={styles.wisdomLabel}>DAILY WISDOM</Text>
            </View>
            <Text style={styles.wisdomQuote}>
              "Music is the shorthand of emotion."
            </Text>
            <Text style={styles.wisdomAuthor}>— Leo Tolstoy</Text>
            <View style={styles.wisdomFooter}>
              <Ionicons name="musical-note" size={12} color={Colors.gold} />
              <Text style={styles.wisdomRaag}>Explore Raag Yaman today →</Text>
            </View>
          </LinearGradient>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.cream },
  scroll: { flex: 1 },
  scrollContent: { paddingBottom: 32 },

  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  avatarContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.maroon,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: Colors.gold,
  },
  avatarText: {
    color: Colors.cream,
    fontFamily: Typography.fontFamily.bold,
    fontSize: 16,
  },
  greetingHindi: {
    fontFamily: Typography.fontFamily.regular,
    fontSize: 11,
    color: Colors.textMuted,
    letterSpacing: 0.5,
  },
  greetingText: {
    fontFamily: Typography.fontFamily.bold,
    fontSize: 16,
    color: Colors.textPrimary,
  },
  notifButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.borderLight,
    position: 'relative',
  },
  notifDot: {
    position: 'absolute',
    top: 9,
    right: 9,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.maroon,
    borderWidth: 1.5,
    borderColor: Colors.cream,
  },

  // Search Bar
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    marginHorizontal: 20,
    marginBottom: 16,
    borderRadius: Theme.radius.xl,
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 10,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    ...Theme.shadow.sm,
  },
  searchPlaceholder: {
    flex: 1,
    fontFamily: Typography.fontFamily.regular,
    fontSize: 14,
    color: Colors.textMuted,
  },

  // Hero Banner
  heroBanner: {
    marginHorizontal: 20,
    height: 220,
    borderRadius: Theme.radius.xl,
    overflow: 'hidden',
    marginBottom: 24,
    ...Theme.shadow.lg,
  },
  heroImage: { width: '100%', height: '100%' },
  heroContent: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
  },
  heroBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(212,175,55,0.2)',
    borderWidth: 1,
    borderColor: Colors.gold,
    borderRadius: Theme.radius.full,
    paddingHorizontal: 10,
    paddingVertical: 3,
    alignSelf: 'flex-start',
    marginBottom: 8,
  },
  heroBadgeText: {
    color: Colors.gold,
    fontFamily: Typography.fontFamily.bold,
    fontSize: 10,
    letterSpacing: 1.5,
  },
  heroTitle: {
    color: Colors.cream,
    fontFamily: Typography.fontFamily.extraBold,
    fontSize: 20,
    lineHeight: 26,
    marginBottom: 4,
  },
  heroSubtitle: {
    color: 'rgba(255,248,231,0.75)',
    fontFamily: Typography.fontFamily.medium,
    fontSize: 12,
    letterSpacing: 0.5,
    marginBottom: 12,
  },
  heroBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.gold,
    borderRadius: Theme.radius.full,
    paddingHorizontal: 16,
    paddingVertical: 8,
    alignSelf: 'flex-start',
  },
  heroBtnText: {
    color: Colors.maroon,
    fontFamily: Typography.fontFamily.bold,
    fontSize: 13,
  },

  // Section
  sectionContainer: { marginBottom: 24 },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 14,
  },
  sectionTitle: {
    fontFamily: Typography.fontFamily.bold,
    fontSize: 18,
    color: Colors.textPrimary,
  },
  seeAll: {
    fontFamily: Typography.fontFamily.semiBold,
    fontSize: 13,
    color: Colors.maroon,
  },
  horizontalList: { paddingHorizontal: 20, gap: 14 },

  // Quick Actions
  quickGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    gap: 12,
  },
  quickItem: {
    width: (SCREEN_WIDTH - 32 - 24) / 3,
    alignItems: 'center',
    gap: 8,
  },
  quickIconBg: {
    width: 56,
    height: 56,
    borderRadius: Theme.radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.borderLight,
  },
  quickLabel: {
    fontFamily: Typography.fontFamily.medium,
    fontSize: 11,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 15,
  },

  // Raag Card
  raagCard: {
    width: CARD_WIDTH,
    height: 200,
    borderRadius: Theme.radius.xl,
    overflow: 'hidden',
    ...Theme.shadow.md,
    position: 'relative',
  },
  raagCardImage: { width: '100%', height: '100%' },
  raagCardGradient: { ...StyleSheet.absoluteFillObject },
  favBtn: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: 'rgba(0,0,0,0.35)',
    borderRadius: Theme.radius.full,
    padding: 6,
  },
  raagTimeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(212,175,55,0.25)',
    borderWidth: 1,
    borderColor: 'rgba(212,175,55,0.5)',
    borderRadius: Theme.radius.full,
    paddingHorizontal: 8,
    paddingVertical: 3,
    alignSelf: 'flex-start',
    marginBottom: 6,
  },
  raagTimeBadgeText: {
    color: Colors.gold,
    fontFamily: Typography.fontFamily.semiBold,
    fontSize: 9,
    letterSpacing: 0.8,
  },
  raagCardContent: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 14,
  },
  raagCardName: {
    color: Colors.cream,
    fontFamily: Typography.fontFamily.bold,
    fontSize: 18,
    marginBottom: 3,
  },
  raagCardThaat: {
    color: 'rgba(255,248,231,0.72)',
    fontFamily: Typography.fontFamily.medium,
    fontSize: 11,
  },

  // Taal Card
  taalCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    marginHorizontal: 20,
    marginBottom: 10,
    borderRadius: Theme.radius.lg,
    padding: 14,
    gap: 14,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    ...Theme.shadow.sm,
  },
  taalLeft: { alignItems: 'center', justifyContent: 'center' },
  taalBeatCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: Colors.maroon + '12',
    borderWidth: 2,
    borderColor: Colors.maroon + '30',
    alignItems: 'center',
    justifyContent: 'center',
  },
  taalBeatNum: {
    fontFamily: Typography.fontFamily.extraBold,
    fontSize: 18,
    color: Colors.maroon,
    lineHeight: 22,
  },
  taalBeatLabel: {
    fontFamily: Typography.fontFamily.regular,
    fontSize: 9,
    color: Colors.maroon,
    letterSpacing: 0.3,
  },
  taalInfo: { flex: 1 },
  taalName: {
    fontFamily: Typography.fontFamily.bold,
    fontSize: 15,
    color: Colors.textPrimary,
  },
  taalHindi: {
    fontFamily: Typography.fontFamily.regular,
    fontSize: 12,
    color: Colors.textMuted,
    marginBottom: 3,
  },
  taalDesc: {
    fontFamily: Typography.fontFamily.regular,
    fontSize: 12,
    color: Colors.textSecondary,
    lineHeight: 17,
    marginBottom: 6,
  },
  taalDiffBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  diffDot: { width: 6, height: 6, borderRadius: 3 },
  diffText: {
    fontFamily: Typography.fontFamily.medium,
    fontSize: 11,
    color: Colors.textMuted,
  },

  // Continue Learning
  continueCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    marginHorizontal: 20,
    marginBottom: 10,
    borderRadius: Theme.radius.lg,
    padding: 12,
    gap: 12,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    ...Theme.shadow.sm,
  },
  continueThumbnail: {
    width: 56,
    height: 56,
    borderRadius: Theme.radius.md,
  },
  continueInfo: { flex: 1 },
  continueName: {
    fontFamily: Typography.fontFamily.semiBold,
    fontSize: 14,
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  continueSub: {
    fontFamily: Typography.fontFamily.regular,
    fontSize: 12,
    color: Colors.textMuted,
    marginBottom: 6,
  },
  progressBar: {
    height: 4,
    backgroundColor: Colors.borderLight,
    borderRadius: 2,
    overflow: 'hidden',
    marginBottom: 3,
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.maroon,
    borderRadius: 2,
  },
  progressText: {
    fontFamily: Typography.fontFamily.medium,
    fontSize: 11,
    color: Colors.textMuted,
  },

  // Wisdom Card
  wisdomCard: {
    marginHorizontal: 20,
    borderRadius: Theme.radius.xl,
    padding: 20,
    ...Theme.shadow.gold,
  },
  wisdomTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 12,
  },
  wisdomLabel: {
    fontFamily: Typography.fontFamily.bold,
    fontSize: 10,
    color: Colors.gold,
    letterSpacing: 2,
  },
  wisdomQuote: {
    fontFamily: Typography.fontFamily.semiBold,
    fontSize: 17,
    color: Colors.cream,
    lineHeight: 24,
    marginBottom: 6,
    fontStyle: 'italic',
  },
  wisdomAuthor: {
    fontFamily: Typography.fontFamily.medium,
    fontSize: 12,
    color: 'rgba(255,248,231,0.6)',
    marginBottom: 16,
  },
  wisdomFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderTopWidth: 1,
    borderTopColor: 'rgba(212,175,55,0.25)',
    paddingTop: 12,
  },
  wisdomRaag: {
    fontFamily: Typography.fontFamily.semiBold,
    fontSize: 12,
    color: Colors.gold,
  },
});
