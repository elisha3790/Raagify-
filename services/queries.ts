import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from './api';

// --- Types ---
export interface PaginationMeta {
  total: number;
  has_more: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: PaginationMeta;
}

export interface Raag {
  id: string;
  name: string;
  hindi_name: string | null;
  thaat: string;
  time_of_day: string;
  mood: string;
  vadi: string;
  samvadi: string;
  aroha: string;
  avaroha: string;
  pakad: string;
  description: string;
  image_url?: string;
  metadata_json?: Record<string, any>;
}

export interface Taal {
  id: string;
  name: string;
  beat_count: number;
  bols?: string;
  description: string;
  metadata_json?: Record<string, any>;
}

export interface Instrument {
  id: string;
  name: string;
  category: string;
  description: string;
  image_url?: string;
  metadata_json?: Record<string, any>;
}

export interface Artist {
  id: string;
  name: string;
  instrument_id: string | null;
  bio: string;
  image_url?: string;
  metadata_json?: Record<string, any>;
}

// --- Hooks ---

// Raags
export const useRaags = (skip = 0, limit = 20) => {
  return useQuery({
    queryKey: ['raags', skip, limit],
    queryFn: async () => {
      const response = await api.get<PaginatedResponse<Raag>>('/raags', { params: { skip, limit } });
      return response.data;
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useRaagById = (id: string) => {
  return useQuery({
    queryKey: ['raag', id],
    queryFn: async () => {
      const response = await api.get<Raag>(`/raags/${id}`);
      return response.data;
    },
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });
};

// Taals
export const useTaals = (skip = 0, limit = 20) => {
  return useQuery({
    queryKey: ['taals', skip, limit],
    queryFn: async () => {
      const response = await api.get<PaginatedResponse<Taal>>('/taals', { params: { skip, limit } });
      return response.data;
    },
    staleTime: 5 * 60 * 1000,
  });
};

export const useTaalById = (id: string) => {
  return useQuery({
    queryKey: ['taal', id],
    queryFn: async () => {
      const response = await api.get<Taal>(`/taals/${id}`);
      return response.data;
    },
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });
};

// Instruments
export const useInstruments = (skip = 0, limit = 20) => {
  return useQuery({
    queryKey: ['instruments', skip, limit],
    queryFn: async () => {
      const response = await api.get<PaginatedResponse<Instrument>>('/instruments', { params: { skip, limit } });
      return response.data;
    },
    staleTime: 5 * 60 * 1000,
  });
};

export const useInstrumentById = (id: string) => {
  return useQuery({
    queryKey: ['instrument', id],
    queryFn: async () => {
      const response = await api.get<Instrument>(`/instruments/${id}`);
      return response.data;
    },
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });
};

// Artists
export const useArtists = (skip = 0, limit = 20) => {
  return useQuery({
    queryKey: ['artists', skip, limit],
    queryFn: async () => {
      const response = await api.get<PaginatedResponse<Artist>>('/artists', { params: { skip, limit } });
      return response.data;
    },
    staleTime: 5 * 60 * 1000,
  });
};

export const useArtistById = (id: string) => {
  return useQuery({
    queryKey: ['artist', id],
    queryFn: async () => {
      const response = await api.get<Artist>(`/artists/${id}`);
      return response.data;
    },
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });
};

// Search
export interface SearchResultItem {
  id: string;
  type: 'raag' | 'taal' | 'instrument' | 'artist';
  name: string;
  subtitle?: string | null;
  description?: string | null;
  image?: string | null;
  metadata?: any;
}

export interface SearchResponseGroup {
  raags: SearchResultItem[];
  taals: SearchResultItem[];
  instruments: SearchResultItem[];
  artists: SearchResultItem[];
}

export interface SearchMeta {
  total_results: number;
}

export interface SearchResponse {
  query: string;
  results: SearchResponseGroup;
  meta: SearchMeta;
}

export const useSearch = (query: string, limit = 10) => {
  return useQuery({
    queryKey: ['search', query, limit],
    queryFn: async () => {
      const response = await api.get<SearchResponse>('/search', { params: { q: query, limit } });
      return response.data;
    },
    enabled: query.length >= 2,
    staleTime: 5 * 60 * 1000,
  });
};

// ─── Favorites ────────────────────────────────────────────────────────────────

// AI Guru
export interface SourceRef {
  type: 'raag' | 'taal' | 'instrument' | 'artist';
  name: string;
  id: string;
}

export interface AskGuruResponse {
  answer: string;
  sources: SourceRef[];
}

export const useAskGuru = () => {
  return useMutation({
    mutationFn: async (question: string) => {
      const response = await api.post<AskGuruResponse>('/ai/ask', { question });
      return response.data;
    },
  });
};

export interface FavoriteItem {
  id: string;
  entity_type: 'raag' | 'taal' | 'instrument' | 'artist';
  entity_id: string;
  name?: string | null;
  subtitle?: string | null;
  description?: string | null;
  image?: string | null;
  created_at?: string | null;
}

export interface FavoritesListResponse {
  raags: FavoriteItem[];
  taals: FavoriteItem[];
  instruments: FavoriteItem[];
  artists: FavoriteItem[];
  total: number;
}

export interface FavoriteCreate {
  entity_type: string;
  entity_id: string;
}

/** Fetch all favorites, grouped by type */
export const useFavorites = () => {
  return useQuery({
    queryKey: ['favorites'],
    queryFn: async () => {
      const response = await api.get<FavoritesListResponse>('/favorites');
      return response.data;
    },
    staleTime: 2 * 60 * 1000,
  });
};

/** Check if a single entity is favorited */
export const useIsFavorited = (entity_type: string, entity_id: string) => {
  return useQuery({
    queryKey: ['favorites', 'check', entity_type, entity_id],
    queryFn: async () => {
      const response = await api.get<{ is_favorited: boolean }>(
        `/favorites/check/${entity_type}/${entity_id}`
      );
      return response.data.is_favorited;
    },
    enabled: !!entity_id,
    staleTime: 2 * 60 * 1000,
  });
};

/** Add a favorite with optimistic update */
export const useAddFavorite = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: FavoriteCreate) => {
      const response = await api.post<FavoriteItem>('/favorites', payload);
      return response.data;
    },
    onMutate: async (payload) => {
      await queryClient.cancelQueries({ queryKey: ['favorites'] });
      await queryClient.cancelQueries({
        queryKey: ['favorites', 'check', payload.entity_type, payload.entity_id],
      });
      // Optimistically mark as favorited
      queryClient.setQueryData(
        ['favorites', 'check', payload.entity_type, payload.entity_id],
        true
      );
    },
    onSettled: (_data, _err, payload) => {
      // Refetch both the list and the check
      queryClient.invalidateQueries({ queryKey: ['favorites'] });
      queryClient.invalidateQueries({
        queryKey: ['favorites', 'check', payload.entity_type, payload.entity_id],
      });
    },
  });
};

/** Remove a favorite with optimistic update */
export const useRemoveFavorite = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: { entity_type: string; entity_id: string }) => {
      await api.delete(`/favorites/${payload.entity_type}/${payload.entity_id}`);
      return payload;
    },
    onMutate: async (payload) => {
      await queryClient.cancelQueries({ queryKey: ['favorites'] });
      await queryClient.cancelQueries({
        queryKey: ['favorites', 'check', payload.entity_type, payload.entity_id],
      });
      // Optimistically mark as NOT favorited
      queryClient.setQueryData(
        ['favorites', 'check', payload.entity_type, payload.entity_id],
        false
      );
    },
    onSettled: (_data, _err, payload) => {
      queryClient.invalidateQueries({ queryKey: ['favorites'] });
      queryClient.invalidateQueries({
        queryKey: ['favorites', 'check', payload.entity_type, payload.entity_id],
      });
    },
  });
};
