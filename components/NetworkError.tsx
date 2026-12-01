import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';

interface NetworkErrorProps {
  message?: string;
  onRetry: () => void;
}

export const NetworkError: React.FC<NetworkErrorProps> = ({ message = 'Something went wrong', onRetry }) => {
  return (
    <View style={styles.container}>
      <Ionicons name="cloud-offline" size={60} color={Colors.textMuted} />
      <Text style={styles.title}>Connection Error</Text>
      <Text style={styles.subtitle}>{message}</Text>
      <TouchableOpacity style={styles.button} onPress={onRetry}>
        <Text style={styles.buttonText}>Try Again</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: Colors.cream,
  },
  title: {
    fontFamily: 'Inter_700Bold',
    fontSize: 20,
    color: Colors.textPrimary,
    marginTop: 20,
    marginBottom: 10,
  },
  subtitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    color: Colors.textMuted,
    textAlign: 'center',
    marginBottom: 30,
  },
  button: {
    backgroundColor: Colors.maroon,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 25,
  },
  buttonText: {
    fontFamily: 'Inter_600SemiBold',
    color: Colors.cream,
    fontSize: 16,
  },
});
