import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Image,
  ImageSourcePropType,
  TextInput,
  ScrollView,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Colors } from '@/constants/Colors';
import { Typography } from '@/constants/Typography';
import { Theme } from '@/constants/Theme';
import { useRaags, useTaals, useInstruments } from '@/services/queries';
import { LoadingSkeleton } from '@/components/LoadingSkeleton';
import { NetworkError } from '@/components/NetworkError';
import type { Raag, Taal, Instrument } from '@/services/queries';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const TABS = ['Raags', 'Taals', 'Instruments'] as const;
type TabType = typeof TABS[number];

const CATEGORIES = ['All', 'Morning', 'Evening', 'Devotional', 'Romantic', 'Classical', 'Beginner Friendly'] as const;
type CategoryType = typeof CATEGORIES[number];

const INSTRUMENT_IMAGES: Record<string, ImageSourcePropType> = {
  sitar: require('@/assets/instruments/sitar.jpg'),
  tabla: require('@/assets/instruments/tabla.jpg'),
  bansuri: require('@/assets/instruments/bansuri.jpg'),
  sarod: require('@/assets/instruments/sarod.jpg'),
};

const DEFAULT_INSTRUMENT_IMAGE = require('@/assets/instruments/default_instrument.jpg');

function getRaagGradient(timeOfDay?: string, mood?: string): readonly [string, string] {
  const value = `${timeOfDay ?? ''} ${mood ?? ''}`.toLowerCase();
  if (value.includes('morning') || value.includes('dawn')) return ['#F9A03F', '#FFD166'];
  if (value.includes('afternoon')) return ['#E9C46A', '#F4A261'];
  if (value.includes('evening') || value.includes('sunset')) return ['#5E60CE', '#48BFE3'];
  if (value.includes('night') || value.includes('midnight')) return ['#1A1A3A', '#3D3D6B'];
  if (value.includes('devotional')) return ['#6D213C', '#D4AF37'];
  if (value.includes('romantic')) return ['#8B2A4E', '#E8C84A'];
  return ['#6D213C', '#2C2C54'];
}

function getInstrumentImage(name: string): ImageSourcePropType {
  const key = name.toLowerCase().split(' ')[0];
  return INSTRUMENT_IMAGES[key] ?? DEFAULT_INSTRUMENT_IMAGE;
}

// ─── Category Chips ───────────────────────────────────────────────────────────
function CategoryChips({
  selected,
  onSelect,
}: {
  selected: CategoryType;
  onSelect: (c: CategoryType) => void;
}) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.chipsRow}
    >
      {CATEGORIES.map((cat) => (
        <TouchableOpacity
          key={cat}
          style={[styles.chip, selected === cat && styles.chipActive]}
          onPress={() => onSelect(cat)}
          activeOpacity={0.8}
        >
          <Text style={[styles.chipText, selected === cat && styles.chipTextActive]}>
            {cat}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

// ─── Raag List Card ───────────────────────────────────────────────────────────
function RaagListCard({ raag }: { raag: Raag }) {
  const router = useRouter();
  const [isFav, setIsFav] = useState(false);
  const gradient = getRaagGradient(raag.time_of_day, raag.mood);

  return (
    <TouchableOpacity
      style={styles.raagListCard}
      onPress={() => router.push(`/raag/${raag.id}` as any)}
      activeOpacity={0.85}
    >
      <View style={styles.raagListImageWrap}>
        <LinearGradient
          colors={gradient}
          style={styles.raagArtwork}
        >
          <Ionicons name="musical-notes" size={28} color="rgba(255,248,231,0.9)" />
          <View style={styles.raagOrbit} />
          <View style={styles.raagOrbitSmall} />
        </LinearGradient>
        <View style={styles.raagListTimeBadge}>
          <Text style={styles.raagListTimeBadgeText}>{raag.time_of_day}</Text>
        </View>
      </View>
      <View style={styles.raagListInfo}>
        <View style={styles.raagListRow}>
          <Text style={styles.raagListName}>{raag.name}</Text>
          <TouchableOpacity
            onPress={() => setIsFav(!isFav)}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Ionicons
              name={isFav ? 'heart' : 'heart-outline'}
              size={18}
              color={isFav ? '#FF6B6B' : Colors.textMuted}
            />
          </TouchableOpacity>
        </View>
        <Text style={styles.raagListHindi}>{raag.hindi_name}</Text>
        <Text style={styles.raagListThaat}>{raag.thaat} Thaat</Text>
        <View style={styles.raagListFooter}>
          <View style={[styles.moodBadge, { backgroundColor: Colors.maroon + '12' }]}>
            <Text style={[styles.moodBadgeText, { color: Colors.maroon }]}>{raag.mood}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

// ─── Taal Grid Card ───────────────────────────────────────────────────────────
function TaalGridCard({ taal }: { taal: Taal }) {
  const router = useRouter();
  const beatDots = Array.from({ length: Math.min(taal.beat_count, 16) });

  return (
    <TouchableOpacity
      style={styles.taalGridCard}
      activeOpacity={0.85}
      onPress={() => router.push(`/taal/${taal.id}` as any)}
    >
      <LinearGradient
        colors={['#FFFDF7', '#ECEBFF']}
        style={styles.taalCardBg}
      />
      <View style={styles.waveRow}>
        {[10, 18, 28, 16, 24, 12, 30].map((height, index) => (
          <View key={index} style={[styles.waveBar, { height }]} />
        ))}
      </View>
      <View style={styles.taalBeatBubble}>
        <Text style={styles.taalBeatNum}>{taal.beat_count}</Text>
        <Text style={styles.taalBeatLabel}>beats</Text>
      </View>
      <View style={styles.beatDots}>
        {beatDots.map((_, index) => (
          <View key={index} style={styles.beatDot} />
        ))}
      </View>
      <Text style={styles.taalGridName}>{taal.name}</Text>
      <Text style={styles.taalGridDesc} numberOfLines={2}>{taal.description}</Text>
    </TouchableOpacity>
  );
}

// ─── Instrument Card ──────────────────────────────────────────────────────────
function InstrumentCard({ instrument }: { instrument: Instrument }) {
  const router = useRouter();
  const catColor =
    instrument.category?.toLowerCase().includes('string')
      ? Colors.maroon
      : instrument.category?.toLowerCase().includes('percussion')
      ? Colors.indigo
      : instrument.category?.toLowerCase().includes('wind')
      ? '#2E7D32'
      : '#E65100';

  return (
    <TouchableOpacity
      style={styles.instrumentCard}
      activeOpacity={0.85}
      onPress={() => router.push(`/instrument/${instrument.id}` as any)}
    >
      <Image source={getInstrumentImage(instrument.name)} style={styles.instrumentImage} resizeMode="cover" />
      <LinearGradient
        colors={['transparent', 'rgba(26,10,18,0.88)']}
        style={StyleSheet.absoluteFill}
      />
      <View style={[styles.catBadge, { backgroundColor: catColor }]}>
        <Text style={styles.catBadgeText}>{instrument.category || 'Other'}</Text>
      </View>
      <View style={styles.instrumentContent}>
        <Text style={styles.instrumentName}>{instrument.name}</Text>
        <Text style={styles.instrumentHindi} numberOfLines={2}>{instrument.description}</Text>
      </View>
    </TouchableOpacity>
  );
}

export default function ExploreScreen() {
  const [activeTab, setActiveTab] = useState<TabType>('Raags');
  const [activeCategory, setActiveCategory] = useState<CategoryType>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const { data: raagsData, isPending: raagsLoading, isError: raagsError, refetch: refetchRaags } = useRaags(0, 50);
  const { data: taalsData, isPending: taalsLoading, isError: taalsError, refetch: refetchTaals } = useTaals(0, 50);
  const { data: instrumentsData, isPending: instLoading, isError: instError, refetch: refetchInst } = useInstruments(0, 50);

  const RAAGS = raagsData?.data || [];
  const TAALS = taalsData?.data || [];
  const INSTRUMENTS = instrumentsData?.data || [];

  const filteredRaags = useMemo(() => {
    let result = RAAGS;
    if (activeCategory !== 'All') {
      result = result.filter((r) => r.time_of_day?.includes(activeCategory as any) || r.mood?.includes(activeCategory as any));
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (r) =>
          r.name?.toLowerCase().includes(q) ||
          r.thaat?.toLowerCase().includes(q) ||
          r.mood?.toLowerCase().includes(q)
      );
    }
    return result;
  }, [activeCategory, searchQuery, RAAGS]);

  const filteredTaals = useMemo(() => {
    if (!searchQuery.trim()) return TAALS;
    const q = searchQuery.toLowerCase();
    return TAALS.filter(
      (t) =>
        t.name?.toLowerCase().includes(q) ||
        String(t.beat_count).includes(q) ||
        t.description?.toLowerCase().includes(q)
    );
  }, [searchQuery, TAALS]);

  const filteredInstruments = useMemo(() => {
    if (!searchQuery.trim()) return INSTRUMENTS;
    const q = searchQuery.toLowerCase();
    return INSTRUMENTS.filter(
      (i) => i.name?.toLowerCase().includes(q) || i.category?.toLowerCase().includes(q)
    );
  }, [searchQuery, INSTRUMENTS]);

  const isLoading = raagsLoading || taalsLoading || instLoading;
  const isError = raagsError || taalsError || instError;


  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.exploreHeader}>
        <Text style={styles.exploreTitle}>Explore</Text>
        <TouchableOpacity style={styles.filterBtn}>
          <Ionicons name="options-outline" size={20} color={Colors.maroon} />
        </TouchableOpacity>
      </View>

      {/* Search */}
      <View style={styles.searchWrap}>
        <Ionicons name="search-outline" size={18} color={Colors.textMuted} />
        <TextInput
          style={styles.searchInput}
          placeholder={`Search ${activeTab}...`}
          placeholderTextColor={Colors.textMuted}
          value={searchQuery}
          onChangeText={setSearchQuery}
          returnKeyType="search"
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery('')}>
            <Ionicons name="close-circle" size={18} color={Colors.textMuted} />
          </TouchableOpacity>
        )}
      </View>

      {/* Tab Bar */}
      <View style={styles.tabBar}>
        {TABS.map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tabItem, activeTab === tab && styles.tabItemActive]}
            onPress={() => setActiveTab(tab)}
            activeOpacity={0.8}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Category Chips — only for Raags */}
      {activeTab === 'Raags' && (
        <CategoryChips selected={activeCategory} onSelect={setActiveCategory} />
      )}

      {/* States */}
      {isError && (
        <NetworkError onRetry={() => { refetchRaags(); refetchTaals(); refetchInst(); }} />
      )}

      {isLoading && !isError && (
        <View style={{ padding: 20 }}>
          <LoadingSkeleton />
          <LoadingSkeleton />
        </View>
      )}

      {/* Content */}
      {!isLoading && !isError && activeTab === 'Raags' && (
        <FlatList
          data={filteredRaags}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <RaagListCard raag={item} />}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Ionicons name="musical-notes-outline" size={48} color={Colors.textMuted} />
              <Text style={styles.emptyText}>No raags found</Text>
            </View>
          }
        />
      )}

      {!isLoading && !isError && activeTab === 'Taals' && (
        <FlatList
          key="taals-grid"
          data={filteredTaals}
          keyExtractor={(item) => item.id}
          numColumns={2}
          renderItem={({ item }) => <TaalGridCard taal={item} />}
          contentContainerStyle={styles.gridContent}
          columnWrapperStyle={styles.gridRow}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Ionicons name="radio-outline" size={48} color={Colors.textMuted} />
              <Text style={styles.emptyText}>No taals found</Text>
            </View>
          }
        />
      )}

      {!isLoading && !isError && activeTab === 'Instruments' && (
        <FlatList
          key="instruments-grid"
          data={filteredInstruments}
          keyExtractor={(item) => item.id}
          numColumns={2}
          renderItem={({ item }) => <InstrumentCard instrument={item} />}
          contentContainerStyle={styles.gridContent}
          columnWrapperStyle={styles.gridRow}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Ionicons name="musical-notes-outline" size={48} color={Colors.textMuted} />
              <Text style={styles.emptyText}>No instruments found</Text>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const CARD_W = (SCREEN_WIDTH - 48) / 2;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.cream },

  exploreHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 12,
  },
  exploreTitle: {
    fontFamily: Typography.fontFamily.extraBold,
    fontSize: 28,
    color: Colors.textPrimary,
  },
  filterBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    alignItems: 'center',
    justifyContent: 'center',
    ...Theme.shadow.sm,
  },

  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    marginHorizontal: 20,
    marginBottom: 14,
    borderRadius: Theme.radius.xl,
    paddingHorizontal: 14,
    paddingVertical: 11,
    gap: 10,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    ...Theme.shadow.sm,
  },
  searchInput: {
    flex: 1,
    fontFamily: Typography.fontFamily.regular,
    fontSize: 14,
    color: Colors.textPrimary,
    padding: 0,
  },

  tabBar: {
    flexDirection: 'row',
    marginHorizontal: 20,
    backgroundColor: Colors.surface,
    borderRadius: Theme.radius.lg,
    padding: 4,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: Colors.borderLight,
  },
  tabItem: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: Theme.radius.md,
  },
  tabItemActive: { backgroundColor: Colors.maroon },
  tabText: {
    fontFamily: Typography.fontFamily.semiBold,
    fontSize: 13,
    color: Colors.textMuted,
  },
  tabTextActive: { color: Colors.cream },

  chipsRow: {
    paddingHorizontal: 20,
    paddingBottom: 14,
    gap: 8,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: Theme.radius.full,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.borderLight,
  },
  chipActive: {
    backgroundColor: Colors.maroon,
    borderColor: Colors.maroon,
  },
  chipText: {
    fontFamily: Typography.fontFamily.medium,
    fontSize: 12,
    color: Colors.textSecondary,
  },
  chipTextActive: { color: Colors.cream },

  listContent: { paddingHorizontal: 20, paddingBottom: 24, gap: 12 },
  gridContent: { paddingHorizontal: 16, paddingBottom: 24 },
  gridRow: { gap: 12, marginBottom: 12 },

  // Raag List Card
  raagListCard: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderRadius: Theme.radius.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.borderLight,
    ...Theme.shadow.sm,
  },
  raagListImageWrap: { width: 110, position: 'relative' },
  raagListImage: { width: 110, height: 120 },
  raagArtwork: {
    width: 110,
    height: 120,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  raagOrbit: {
    position: 'absolute',
    width: 92,
    height: 92,
    borderRadius: 46,
    borderWidth: 1,
    borderColor: 'rgba(255,248,231,0.28)',
  },
  raagOrbitSmall: {
    position: 'absolute',
    width: 54,
    height: 54,
    borderRadius: 27,
    borderWidth: 1,
    borderColor: 'rgba(212,175,55,0.45)',
  },
  raagListTimeBadge: {
    position: 'absolute',
    bottom: 8,
    left: 8,
    backgroundColor: 'rgba(212,175,55,0.85)',
    borderRadius: Theme.radius.full,
    paddingHorizontal: 7,
    paddingVertical: 2,
  },
  raagListTimeBadgeText: {
    fontFamily: Typography.fontFamily.bold,
    fontSize: 9,
    color: Colors.maroonDark,
    letterSpacing: 0.5,
  },
  raagListInfo: { flex: 1, padding: 12 },
  raagListRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 2,
  },
  raagListName: {
    fontFamily: Typography.fontFamily.bold,
    fontSize: 16,
    color: Colors.textPrimary,
    flex: 1,
  },
  raagListHindi: {
    fontFamily: Typography.fontFamily.regular,
    fontSize: 12,
    color: Colors.textMuted,
    marginBottom: 2,
  },
  raagListThaat: {
    fontFamily: Typography.fontFamily.medium,
    fontSize: 12,
    color: Colors.textSecondary,
    marginBottom: 8,
  },
  raagListFooter: { flexDirection: 'row', gap: 6, flexWrap: 'wrap' },
  moodBadge: {
    borderRadius: Theme.radius.full,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  moodBadgeText: {
    fontFamily: Typography.fontFamily.medium,
    fontSize: 10,
  },
  diffBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderRadius: Theme.radius.full,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  diffDot: { width: 5, height: 5, borderRadius: 2.5 },
  diffBadgeText: { fontFamily: Typography.fontFamily.medium, fontSize: 10 },

  // Taal Grid Card
  taalGridCard: {
    width: CARD_W,
    backgroundColor: Colors.surface,
    borderRadius: Theme.radius.xl,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    overflow: 'hidden',
    ...Theme.shadow.sm,
  },
  taalCardBg: { ...StyleSheet.absoluteFillObject },
  waveRow: {
    position: 'absolute',
    top: 12,
    right: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  waveBar: {
    width: 4,
    borderRadius: 2,
    backgroundColor: Colors.indigo + '35',
  },
  taalBeatBubble: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: Colors.indigo + '15',
    borderWidth: 2,
    borderColor: Colors.indigo + '30',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  beatDots: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
    marginBottom: 10,
  },
  beatDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: Colors.gold,
  },
  taalBeatNum: {
    fontFamily: Typography.fontFamily.extraBold,
    fontSize: 20,
    color: Colors.indigo,
    lineHeight: 24,
  },
  taalBeatLabel: {
    fontFamily: Typography.fontFamily.regular,
    fontSize: 9,
    color: Colors.indigo,
  },
  taalGridName: {
    fontFamily: Typography.fontFamily.bold,
    fontSize: 15,
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  taalGridHindi: {
    fontFamily: Typography.fontFamily.regular,
    fontSize: 12,
    color: Colors.textMuted,
    marginBottom: 6,
  },
  taalGridDesc: {
    fontFamily: Typography.fontFamily.regular,
    fontSize: 11,
    color: Colors.textSecondary,
    lineHeight: 16,
    marginBottom: 10,
  },
  tempoBadge: {
    borderRadius: Theme.radius.full,
    paddingHorizontal: 8,
    paddingVertical: 4,
    alignSelf: 'flex-start',
  },
  tempoText: { fontFamily: Typography.fontFamily.medium, fontSize: 10 },

  // Instrument Card
  instrumentCard: {
    width: CARD_W,
    height: 180,
    borderRadius: Theme.radius.xl,
    overflow: 'hidden',
    ...Theme.shadow.md,
  },
  instrumentImage: { width: '100%', height: '100%' },
  catBadge: {
    position: 'absolute',
    top: 10,
    left: 10,
    borderRadius: Theme.radius.full,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  catBadgeText: {
    fontFamily: Typography.fontFamily.bold,
    fontSize: 9,
    color: Colors.cream,
    letterSpacing: 0.5,
  },
  instrumentContent: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 12,
  },
  instrumentName: {
    fontFamily: Typography.fontFamily.bold,
    fontSize: 15,
    color: Colors.cream,
    marginBottom: 2,
  },
  instrumentHindi: {
    fontFamily: Typography.fontFamily.regular,
    fontSize: 11,
    color: 'rgba(255,248,231,0.7)',
    marginBottom: 2,
  },
  instrumentArtist: {
    fontFamily: Typography.fontFamily.medium,
    fontSize: 10,
    color: Colors.gold,
  },

  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    gap: 12,
  },
  emptyText: {
    fontFamily: Typography.fontFamily.medium,
    fontSize: 15,
    color: Colors.textMuted,
  },
});
