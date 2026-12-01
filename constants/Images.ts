export const raagImages: Record<string, any> = {
  'yaman': require('@/assets/raags/yaman.jpg'),
  'bhairav': require('@/assets/raags/bhairav.jpg'),
  'malkauns': require('@/assets/raags/malkauns.jpg'),
  'desh': require('@/assets/raags/desh.jpg'),
  'bageshree': require('@/assets/raags/bageshree.jpg'),
};

export const defaultRaagImage = 'https://images.unsplash.com/photo-1516280440502-868516ee7175?w=500';
export const defaultInstrumentImage = 'https://images.unsplash.com/photo-1510914902120-cf45b08c6a0b?w=500';
export const defaultArtistImage = 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=500';

export function getRaagImage(url?: string | null) {
  if (url && raagImages[url]) {
    return raagImages[url];
  }
  return { uri: defaultRaagImage };
}

// In the future, these can map to local assets similar to raagImages
export function getInstrumentImage(url?: string | null) {
  // If we had a local map, we'd check it here
  return { uri: defaultInstrumentImage };
}

export function getArtistImage(url?: string | null) {
  // If we had a local map, we'd check it here
  return { uri: defaultArtistImage };
}
