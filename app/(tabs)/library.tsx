import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Image,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Colors } from '@/constants/Colors';
import { Typography } from '@/constants/Typography';
import { Theme } from '@/constants/Theme';
import {
  useFavorites,
  useRemoveFavorite,
  FavoriteItem,
} from '@/services/queries';
import { NetworkError } from '@/components/NetworkError';

const FILTERS = ['All', 'Raags', 'Taals', 'Instruments', 'Artists'] as const;
type FilterType = typeof FILTERS[number];

// ─── Filter Chips ─────────────────────────────────────────────────────────────
function FilterChips({
  selected,
  counts,
  onSelect,
}: {
  selected: FilterType;
  counts: Record<string, number>;
  onSelect: (f: FilterType) => void;
}) {
  return (
    <FlatList
      data={FILTERS}
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.filterList}
      keyExtractor={(item) => item}
      renderItem={({ item }) => (
        <TouchableOpacity
          style={[styles.filterChip, selected === item && styles.filterChipActive]}
          onPress={() => onSelect(item)}
          activeOpacity={0.8}
        >
          <Text style={[styles.filterChipText, selected === item && styles.filterChipTextActive]}>
            {item}
            {counts[item] ? ` (${counts[item]})` : ''}
          </Text>
        </TouchableOpacity>
      )}
    />
  );
}

// ─── Favorite Card ────────────────────────────────────────────────────────────
function FavoriteCard({
  item,
  onRemove,
}: {
  item: FavoriteItem;
  onRemove: (item: FavoriteItem) => void;
}) {
  const router = useRouter();

  const handlePress = () => {
    router.push(`/${item.entity_type}/${item.entity_id}` as any);
  };

  const iconName =
    item.entity_type === 'raag'
      ? 'musical-notes'
      : item.entity_type === 'taal'
      ? 'radio'
      : item.entity_type === 'instrument'
      ? 'musical-notes-outline'
      : 'person';

  return (
    <TouchableOpacity style={styles.card} onPress={handlePress} activeOpacity={0.85}>
      <View style={styles.cardImageWrap}>
        {item.image ? (
          <Image source={{ uri: item.image }} style={styles.cardImage} resizeMode="cover" />
        ) : (
          <View style={styles.cardIconWrap}>
            <Ionicons name={iconName} size={24} color={Colors.maroon} />
          </View>
        )}
        <View style={styles.typeBadge}>
          <Ionicons name={iconName} size={10} color={Colors.cream} />
        </View>
      </View>

      <View style={styles.cardInfo}>
        <Text style={styles.cardName} numberOfLines={1}>
          {item.name ?? 'Unknown'}
        </Text>
        {item.subtitle ? (
          <Text style={styles.cardSub} numberOfLines={1}>
            {item.subtitle}
          </Text>
        ) : null}
      </View>

      <TouchableOpacity
        style={styles.removeBtn}
        onPress={() => onRemove(item)}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
      >
        <Ionicons name="heart" size={22} color={Colors.maroon} />
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

// ─── Section Header ───────────────────────────────────────────────────────────
function SectionHeader({ title, count }: { title: string; count: number }) {
  if (count === 0) return null;
  return (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <View style={styles.sectionBadge}>
        <Text style={styles.sectionBadgeText}>{count}</Text>
      </View>
    </View>
  );
}

// ─── Main Screen ──────────────────────────────────────────────────────────────
export default function LibraryScreen() {
  const router = useRouter();
  const [activeFilter, setActiveFilter] = useState<FilterType>('All');

  const { data, isPending, isError, refetch, isRefetching } = useFavorites();
  const { mutate: removeFavorite } = useRemoveFavorite();

  const handleRemove = (item: FavoriteItem) => {
    removeFavorite({ entity_type: item.entity_type, entity_id: item.entity_id });
  };

  const allItems: FavoriteItem[] = [
    ...(data?.raags ?? []),
    ...(data?.taals ?? []),
    ...(data?.instruments ?? []),
    ...(data?.artists ?? []),
  ];

  const counts: Record<string, number> = {
    All: data?.total ?? 0,
    Raags: data?.raags?.length ?? 0,
    Taals: data?.taals?.length ?? 0,
    Instruments: data?.instruments?.length ?? 0,
    Artists: data?.artists?.length ?? 0,
  };

  const displayData =
    activeFilter === 'All'
      ? allItems
      : allItems.filter(
          (item) =>
            item.entity_type === activeFilter.toLowerCase().slice(0, -1)
        );

  const renderContent = () => {
    if (isPending) {
      return (
        <View style={styles.centered}>
          <ActivityIndicator size="large" color={Colors.maroon} />
          <Text style={styles.loadingText}>Loading your library…</Text>
        </View>
      );
    }

    if (isError) {
      return <NetworkError onRetry={refetch} />;
    }

    if (allItems.length === 0) {
      return (
        <View style={styles.emptyState}>
          <Ionicons name="heart-half-outline" size={72} color={Colors.border} />
          <Text style={styles.emptyTitle}>Your Library is Empty</Text>
          <Text style={styles.emptySub}>
            Tap the heart icon on any Raag, Taal, Instrument, or Artist to save it here.
          </Text>
          <TouchableOpacity style={styles.exploreBtn} onPress={() => router.push('/(tabs)/' as any)}>
            <Text style={styles.exploreBtnText}>Explore Content</Text>
          </TouchableOpacity>
        </View>
      );
    }

    return (
      <FlatList
        data={displayData}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={isRefetching}
            onRefresh={refetch}
            tintColor={Colors.maroon}
          />
        }
        ListHeaderComponent={
          activeFilter === 'All' ? (
            <View>
              {data && data.raags.length > 0 && (
                <SectionHeader title="Raags" count={data.raags.length} />
              )}
            </View>
          ) : null
        }
        renderItem={({ item }) => (
          <FavoriteCard item={item} onRemove={handleRemove} />
        )}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons name="filter-outline" size={48} color={Colors.border} />
            <Text style={styles.emptyTitle}>No {activeFilter} Saved</Text>
            <Text style={styles.emptySub}>
              You haven't favorited any {activeFilter.toLowerCase()} yet.
            </Text>
          </View>
        }
      />
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>My Library</Text>
          {data && data.total > 0 && (
            <Text style={styles.headerSub}>{data.total} saved items</Text>
          )}
        </View>
        <TouchableOpacity style={styles.searchBtn} onPress={() => router.push('/search')}>
          <Ionicons name="search-outline" size={22} color={Colors.maroon} />
        </TouchableOpacity>
      </View>

      {/* Filter Chips */}
      {!isPending && !isError && (
        <View style={styles.filterWrap}>
          <FilterChips
            selected={activeFilter}
            counts={counts}
            onSelect={setActiveFilter}
          />
        </View>
      )}

      {renderContent()}
    </SafeAreaView>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.cream },

  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 16,
  },
  headerTitle: {
    fontFamily: Typography.fontFamily.extraBold,
    fontSize: 28,
    color: Colors.textPrimary,
  },
  headerSub: {
    fontFamily: Typography.fontFamily.regular,
    fontSize: 13,
    color: Colors.textMuted,
    marginTop: 2,
  },
  searchBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.borderLight,
    marginTop: 4,
  },

  filterWrap: { marginBottom: 8 },
  filterList: { paddingHorizontal: 20, gap: 8 },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: Theme.radius.full,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    backgroundColor: Colors.surface,
  },
  filterChipActive: {
    backgroundColor: Colors.maroon,
    borderColor: Colors.maroon,
  },
  filterChipText: {
    fontFamily: Typography.fontFamily.medium,
    fontSize: 13,
    color: Colors.textSecondary,
  },
  filterChipTextActive: { color: Colors.cream },

  listContent: { paddingHorizontal: 20, paddingBottom: 32, paddingTop: 8, gap: 10 },

  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    marginTop: 8,
    gap: 8,
  },
  sectionTitle: {
    fontFamily: Typography.fontFamily.bold,
    fontSize: 18,
    color: Colors.textPrimary,
  },
  sectionBadge: {
    backgroundColor: Colors.maroon + '20',
    borderRadius: Theme.radius.full,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  sectionBadgeText: {
    fontFamily: Typography.fontFamily.bold,
    fontSize: 12,
    color: Colors.maroon,
  },

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: Theme.radius.lg,
    padding: 12,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    ...Theme.shadow.sm,
  },
  cardImageWrap: { position: 'relative' },
  cardImage: {
    width: 60,
    height: 60,
    borderRadius: Theme.radius.md,
  },
  cardIconWrap: {
    width: 60,
    height: 60,
    borderRadius: Theme.radius.md,
    backgroundColor: Colors.maroon + '12',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.maroon + '25',
  },
  typeBadge: {
    position: 'absolute',
    bottom: -4,
    right: -4,
    backgroundColor: Colors.maroon,
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: Colors.surface,
  },
  cardInfo: { flex: 1, paddingLeft: 14 },
  cardName: {
    fontFamily: Typography.fontFamily.bold,
    fontSize: 16,
    color: Colors.textPrimary,
    marginBottom: 3,
  },
  cardSub: {
    fontFamily: Typography.fontFamily.regular,
    fontSize: 13,
    color: Colors.textMuted,
  },
  removeBtn: { padding: 8 },

  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 80,
    gap: 12,
  },
  loadingText: {
    fontFamily: Typography.fontFamily.regular,
    fontSize: 14,
    color: Colors.textMuted,
  },

  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
    marginTop: 40,
  },
  emptyTitle: {
    fontFamily: Typography.fontFamily.bold,
    fontSize: 20,
    color: Colors.textPrimary,
    marginTop: 20,
    marginBottom: 10,
  },
  emptySub: {
    fontFamily: Typography.fontFamily.regular,
    fontSize: 14,
    color: Colors.textMuted,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 28,
  },
  exploreBtn: {
    backgroundColor: Colors.maroon,
    paddingHorizontal: 28,
    paddingVertical: 14,
    borderRadius: Theme.radius.full,
  },
  exploreBtnText: {
    fontFamily: Typography.fontFamily.bold,
    fontSize: 14,
    color: Colors.cream,
  },
});
