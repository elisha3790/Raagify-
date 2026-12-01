/**
 * FavoriteButton
 *
 * A reusable heart button for Raag, Taal, Instrument, and Artist detail screens.
 * Uses optimistic updates via React Query — the heart fills instantly on tap
 * without waiting for the network response.
 *
 * Usage:
 *   <FavoriteButton entity_type="raag" entity_id={raag.id} />
 */

import React from 'react';
import { TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';
import { useIsFavorited, useAddFavorite, useRemoveFavorite } from '@/services/queries';

interface FavoriteButtonProps {
  entity_type: 'raag' | 'taal' | 'instrument' | 'artist';
  entity_id: string;
  size?: number;
  style?: object;
}

export function FavoriteButton({
  entity_type,
  entity_id,
  size = 24,
  style,
}: FavoriteButtonProps) {
  const { data: isFavorited, isPending: isChecking } = useIsFavorited(entity_type, entity_id);
  const { mutate: addFavorite, isPending: isAdding } = useAddFavorite();
  const { mutate: removeFavorite, isPending: isRemoving } = useRemoveFavorite();

  const isBusy = isChecking || isAdding || isRemoving;

  const handleToggle = () => {
    if (isBusy) return;
    if (isFavorited) {
      removeFavorite({ entity_type, entity_id });
    } else {
      addFavorite({ entity_type, entity_id });
    }
  };

  if (isChecking) {
    return (
      <ActivityIndicator
        size="small"
        color={Colors.maroon}
        style={[styles.btn, style]}
      />
    );
  }

  return (
    <TouchableOpacity
      style={[styles.btn, style]}
      onPress={handleToggle}
      activeOpacity={0.7}
      hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
    >
      <Ionicons
        name={isFavorited ? 'heart' : 'heart-outline'}
        size={size}
        color={isFavorited ? Colors.maroon : Colors.textMuted}
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn: {
    padding: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
