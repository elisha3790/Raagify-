import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Colors } from '@/constants/Colors';
import { Typography } from '@/constants/Typography';
import { Theme } from '@/constants/Theme';
import { RECENT_SEARCHES, TRENDING_SEARCHES } from '@/data/index';
import { useSearch, SearchResultItem } from '@/services/queries';
import { LoadingSkeleton } from '@/components/LoadingSkeleton';
import { NetworkError } from '@/components/NetworkError';
import { EmptyState } from '@/components/EmptyState';

// Helper custom hook for debouncing
function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);
    return () => clearTimeout(handler);
  }, [value, delay]);
  return debouncedValue;
}

export default function SearchScreen() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 300);

  const { data, isPending, isError, refetch } = useSearch(debouncedQuery.trim());

  const navigateToResult = (item: SearchResultItem) => {
    router.push(`/${item.type}/${item.id}` as any);
  };

  const renderResultItem = ({ item }: { item: SearchResultItem }) => (
    <TouchableOpacity
      style={styles.resultItem}
      onPress={() => navigateToResult(item)}
      activeOpacity={0.8}
    >
      <View style={styles.resultIconWrap}>
        {item.image ? (
          <Image source={{ uri: item.image }} style={styles.resultImage} />
        ) : (
          <Ionicons
            name={item.type === 'raag' ? 'musical-notes' : item.type === 'taal' ? 'radio' : item.type === 'instrument' ? 'musical-notes-outline' : 'person'}
            size={20}
            color={Colors.maroon}
          />
        )}
      </View>
      <View style={styles.resultInfo}>
        <Text style={styles.resultName} numberOfLines={1}>{item.name}</Text>
        <Text style={styles.resultSubtitle} numberOfLines={1}>
          {item.type.charAt(0).toUpperCase() + item.type.slice(1)} {item.subtitle ? `· ${item.subtitle}` : ''}
        </Text>
      </View>
      <Ionicons name="chevron-forward" size={18} color={Colors.textMuted} />
    </TouchableOpacity>
  );

  const renderGroup = (title: string, items: SearchResultItem[]) => {
    if (!items || items.length === 0) return null;
    return (
      <View style={styles.groupContainer}>
        <Text style={styles.groupTitle}>{title}</Text>
        {items.map(item => <View key={item.id}>{renderResultItem({ item })}</View>)}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
        </TouchableOpacity>
        <View style={styles.searchWrap}>
          <Ionicons name="search" size={18} color={Colors.textMuted} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search Raags, Taals, Artists..."
            placeholderTextColor={Colors.textMuted}
            value={query}
            onChangeText={setQuery}
            autoFocus
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={() => setQuery('')}>
              <Ionicons name="close-circle" size={18} color={Colors.textMuted} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {!debouncedQuery.trim() || debouncedQuery.length < 2 ? (
          <View style={styles.content}>
            <Text style={styles.sectionTitle}>Recent Searches</Text>
            <View style={styles.chipsWrap}>
              {RECENT_SEARCHES.map((term, i) => (
                <TouchableOpacity key={i} style={styles.chip} onPress={() => setQuery(term)}>
                  <Ionicons name="time-outline" size={14} color={Colors.textMuted} />
                  <Text style={styles.chipText}>{term}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={[styles.sectionTitle, { marginTop: 24 }]}>Trending Now</Text>
            <View style={styles.chipsWrap}>
              {TRENDING_SEARCHES.map((term, i) => (
                <TouchableOpacity key={i} style={[styles.chip, { backgroundColor: Colors.surface }]} onPress={() => setQuery(term)}>
                  <Ionicons name="trending-up" size={14} color={Colors.maroon} />
                  <Text style={[styles.chipText, { color: Colors.textPrimary }]}>{term}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ) : isPending ? (
          <View style={{ padding: 20 }}>
            <LoadingSkeleton />
            <LoadingSkeleton />
            <LoadingSkeleton />
          </View>
        ) : isError ? (
          <NetworkError onRetry={refetch} />
        ) : data && data.meta.total_results === 0 ? (
          <EmptyState title="No results found" message={`We couldn't find anything matching "${debouncedQuery}"`} />
        ) : data ? (
          <View style={styles.content}>
            {renderGroup('Raags', data.results.raags)}
            {renderGroup('Taals', data.results.taals)}
            {renderGroup('Instruments', data.results.instruments)}
            {renderGroup('Artists', data.results.artists)}
          </View>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.cream },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
    backgroundColor: Colors.surface,
  },
  backBtn: { padding: 4 },
  searchWrap: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.cream,
    borderRadius: Theme.radius.full,
    paddingHorizontal: 12,
    paddingVertical: 8,
    gap: 8,
    borderWidth: 1,
    borderColor: Colors.borderLight,
  },
  searchInput: {
    flex: 1,
    fontFamily: Typography.fontFamily.regular,
    fontSize: 15,
    color: Colors.textPrimary,
    padding: 0,
  },
  scrollContent: { paddingBottom: 40 },
  content: { padding: 20 },
  sectionTitle: {
    fontFamily: Typography.fontFamily.bold,
    fontSize: 16,
    color: Colors.textPrimary,
    marginBottom: 12,
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: Theme.radius.full,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    backgroundColor: 'transparent',
  },
  chipText: {
    fontFamily: Typography.fontFamily.medium,
    fontSize: 13,
    color: Colors.textSecondary,
  },
  groupContainer: { marginBottom: 24 },
  groupTitle: {
    fontFamily: Typography.fontFamily.bold,
    fontSize: 18,
    color: Colors.textPrimary,
    marginBottom: 12,
  },
  resultItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
  },
  resultIconWrap: {
    width: 44,
    height: 44,
    borderRadius: Theme.radius.md,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.borderLight,
    overflow: 'hidden',
  },
  resultImage: {
    width: '100%',
    height: '100%',
  },
  resultInfo: {
    flex: 1,
    marginLeft: 12,
  },
  resultName: {
    fontFamily: Typography.fontFamily.semiBold,
    fontSize: 15,
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  resultSubtitle: {
    fontFamily: Typography.fontFamily.regular,
    fontSize: 12,
    color: Colors.textMuted,
  },
});
