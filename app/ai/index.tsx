import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Stack, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAskGuru } from '@/services/queries';
import { NetworkError } from '@/components/NetworkError';
import { Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

const PRESET_QUESTIONS = {
  "Raags": [
    "What is Yaman?",
    "When should Yaman be performed?",
    "Explain Bhairav."
  ],
  "Taals": [
    "Explain Teentaal.",
    "Explain Dadra.",
    "Compare Rupak and Jhaptal."
  ],
  "Artists": [
    "Who is Ravi Shankar?",
    "Tell me about Zakir Hussain.",
    "Explain Hariprasad Chaurasia."
  ]
};

export default function AIGuruScreen() {
  const router = useRouter();
  const [question, setQuestion] = useState('');
  const askGuruMutation = useAskGuru();

  const handleAsk = () => {
    if (!question.trim()) return;
    askGuruMutation.mutate(question);
  };

  const handlePreset = (q: string) => {
    setQuestion(q);
    askGuruMutation.mutate(q);
  };

  const renderSources = (sources: any[]) => {
    if (!sources || sources.length === 0) return null;

    return (
      <View style={styles.sourcesContainer}>
        <Text style={styles.sourcesTitle}>Sources Used:</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.sourcesList}>
          {sources.map((source, index) => (
            <TouchableOpacity 
              key={index} 
              style={styles.sourceChip}
              onPress={() => {
                if (source.type === 'raag') router.push(`/raag/${source.id}` as any);
                if (source.type === 'taal') router.push(`/taal/${source.id}` as any);
                if (source.type === 'instrument') router.push(`/instrument/${source.id}` as any);
                if (source.type === 'artist') router.push(`/artist/${source.id}` as any);
              }}
            >
              <Text style={styles.sourceChipText}>[{source.name}]</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <Stack.Screen options={{ title: 'AI Guru', headerLargeTitle: false }} />

      <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
        {/* Header Icon */}
        <View style={styles.headerIconContainer}>
          <Ionicons name="sparkles" size={48} color="#FF6B6B" />
          <Text style={styles.headerTitle}>Ask the Guru</Text>
          <Text style={styles.headerSubtitle}>Your personal guide to Indian Classical Music</Text>
        </View>

        {/* Output Area */}
        {askGuruMutation.isPending && (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#FF6B6B" />
            <Text style={styles.loadingText}>The Guru is thinking...</Text>
          </View>
        )}

        {askGuruMutation.isError && (
          <NetworkError message="The Guru is unavailable right now. Please check your connection." onRetry={handleAsk} />
        )}

        {askGuruMutation.isSuccess && askGuruMutation.data && (
          <View style={styles.responseCard}>
            <Text style={styles.responseText}>{askGuruMutation.data.answer}</Text>
            {renderSources(askGuruMutation.data.sources)}
          </View>
        )}

        {/* Empty State / Presets */}
        {!askGuruMutation.isPending && !askGuruMutation.isSuccess && !askGuruMutation.isError && (
          <View style={styles.presetsContainer}>
            {Object.entries(PRESET_QUESTIONS).map(([category, questions], idx) => (
              <View key={idx} style={{ marginBottom: 20 }}>
                <Text style={styles.presetsTitle}>For {category}:</Text>
                <View style={styles.presetsGrid}>
                  {questions.map((q, qIdx) => (
                    <TouchableOpacity key={qIdx} style={styles.presetChip} onPress={() => handlePreset(q)}>
                      <Text style={styles.presetChipText}>{q}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            ))}
          </View>
        )}
      </ScrollView>

      {/* Input Area */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.textInput}
          placeholder="Ask anything about Indian Classical Music..."
          placeholderTextColor="#888"
          value={question}
          onChangeText={setQuestion}
          multiline
          maxLength={300}
        />
        <TouchableOpacity 
          style={[styles.askButton, !question.trim() && styles.askButtonDisabled]} 
          onPress={handleAsk}
          disabled={!question.trim() || askGuruMutation.isPending}
        >
          <Ionicons name="send" size={20} color="#FFF" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 100,
  },
  headerIconContainer: {
    alignItems: 'center',
    marginBottom: 30,
    marginTop: 10,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2D3748',
    marginTop: 10,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#718096',
    marginTop: 5,
    textAlign: 'center',
  },
  loadingContainer: {
    padding: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    marginTop: 15,
    color: '#718096',
    fontSize: 16,
  },
  responseCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
    marginBottom: 20,
  },
  responseText: {
    fontSize: 16,
    color: '#2D3748',
    lineHeight: 24,
  },
  sourcesContainer: {
    marginTop: 20,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#EDF2F7',
  },
  sourcesTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#A0AEC0',
    textTransform: 'uppercase',
    marginBottom: 10,
  },
  sourcesList: {
    flexDirection: 'row',
  },
  sourceChip: {
    backgroundColor: '#EDF2F7',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    marginRight: 8,
  },
  sourceChipText: {
    fontSize: 12,
    color: '#4A5568',
    fontWeight: '600',
  },
  presetsContainer: {
    marginTop: 10,
  },
  presetsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#718096',
    marginBottom: 15,
  },
  presetsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  presetChip: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  presetChipText: {
    fontSize: 14,
    color: '#4A5568',
  },
  inputContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    padding: 15,
    borderTopWidth: 1,
    borderTopColor: '#EDF2F7',
    alignItems: 'flex-end',
  },
  textInput: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingTop: 12,
    paddingBottom: 12,
    fontSize: 16,
    color: '#2D3748',
    maxHeight: 120,
    minHeight: 45,
  },
  askButton: {
    backgroundColor: '#FF6B6B',
    width: 45,
    height: 45,
    borderRadius: 22.5,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 10,
  },
  askButtonDisabled: {
    backgroundColor: '#CBD5E0',
  },
});
