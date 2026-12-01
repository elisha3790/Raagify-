import React, { useRef, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Colors } from '@/constants/Colors';
import { Typography } from '@/constants/Typography';
import { Theme } from '@/constants/Theme';
import { SourceRef, useAskGuru } from '@/services/queries';

type GuruMessage = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  sources?: SourceRef[];
};

const SUGGESTED_QUESTIONS = [
  'What is Yaman?',
  'When should Yaman be performed?',
  'Explain Bhairav.',
  'Explain Teentaal.',
  'Explain Dadra.',
  'Compare Rupak and Jhaptal.',
  'Who is Ravi Shankar?',
  'Tell me about Zakir Hussain.',
  'Explain Hariprasad Chaurasia.',
];

function SourceChips({ sources }: { sources?: SourceRef[] }) {
  const router = useRouter();
  if (!sources?.length) return null;

  const openSource = (source: SourceRef) => {
    router.push(`/${source.type}/${source.id}` as any);
  };

  return (
    <View style={styles.sourcesWrap}>
      <Text style={styles.sourcesTitle}>Sources Used</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.sourcesRow}>
        {sources.map((source) => (
          <TouchableOpacity
            key={`${source.type}-${source.id}`}
            style={styles.sourceChip}
            onPress={() => openSource(source)}
            activeOpacity={0.8}
          >
            <Text style={styles.sourceChipText}>{source.name}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

function ChatBubble({ message }: { message: GuruMessage }) {
  const isUser = message.role === 'user';

  return (
    <View style={[styles.bubbleWrap, isUser ? styles.userBubbleWrap : styles.aiBubbleWrap]}>
      {!isUser && (
        <View style={styles.aiAvatarSmall}>
          <Ionicons name="sparkles" size={12} color={Colors.gold} />
        </View>
      )}
      <View style={[styles.bubble, isUser ? styles.userBubble : styles.aiBubble]}>
        <Text style={[styles.bubbleText, isUser ? styles.userBubbleText : styles.aiBubbleText]}>
          {message.content}
        </Text>
        <SourceChips sources={message.sources} />
      </View>
    </View>
  );
}

export default function AIGuruScreen() {
  const [messages, setMessages] = useState<GuruMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const flatListRef = useRef<FlatList<GuruMessage>>(null);
  const askGuru = useAskGuru();

  const sendMessage = (text: string) => {
    const question = text.trim();
    if (!question || askGuru.isPending) return;

    const userMsg: GuruMessage = {
      id: `msg-${Date.now()}-u`,
      role: 'user',
      content: question,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');

    askGuru.mutate(question, {
      onSuccess: (data) => {
        setMessages((prev) => [
          ...prev,
          {
            id: `msg-${Date.now()}-a`,
            role: 'assistant',
            content: data.answer,
            sources: data.sources,
          },
        ]);
        setTimeout(() => flatListRef.current?.scrollToEnd({ animated: true }), 100);
      },
      onError: (error: any) => {
        const message =
          error?.response?.data?.detail ||
          'AI Guru is unavailable right now. Please try again.';
        setMessages((prev) => [
          ...prev,
          {
            id: `msg-${Date.now()}-e`,
            role: 'assistant',
            content: message,
          },
        ]);
      },
    });
  };

  const showWelcome = messages.length === 0;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <LinearGradient colors={[Colors.maroon, Colors.maroonDark]} style={styles.headerAvatar}>
            <Ionicons name="sparkles" size={18} color={Colors.gold} />
          </LinearGradient>
          <View>
            <Text style={styles.headerTitle}>AI Guru</Text>
            <Text style={styles.headerSub}>Grounded in Raagify's database</Text>
          </View>
        </View>
      </View>

      <KeyboardAvoidingView
        style={styles.keyboardWrap}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <FlatList
          ref={flatListRef}
          data={messages}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <ChatBubble message={item} />}
          contentContainerStyle={[styles.messageList, showWelcome && styles.messageListCentered]}
          ListHeaderComponent={
            showWelcome ? (
              <View style={styles.welcomeWrap}>
                <LinearGradient colors={[Colors.maroon, Colors.maroonDark]} style={styles.aiAvatarLarge}>
                  <Ionicons name="sparkles" size={32} color={Colors.gold} />
                </LinearGradient>
                <Text style={styles.welcomeTitle}>Ask AI Guru</Text>
                <Text style={styles.welcomeSubtitle}>Raags, taals, instruments, and artists</Text>
                <View style={styles.promptsGrid}>
                  {SUGGESTED_QUESTIONS.map((question) => (
                    <TouchableOpacity
                      key={question}
                      style={styles.promptCard}
                      onPress={() => sendMessage(question)}
                      activeOpacity={0.8}
                    >
                      <Text style={styles.promptCardText}>{question}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            ) : null
          }
          ListFooterComponent={
            askGuru.isPending ? (
              <View style={styles.loadingRow}>
                <ActivityIndicator size="small" color={Colors.maroon} />
                <Text style={styles.loadingText}>Searching Raagify and asking Gemini...</Text>
              </View>
            ) : null
          }
          onContentSizeChange={() => {
            if (messages.length > 0) flatListRef.current?.scrollToEnd({ animated: true });
          }}
        />

        {messages.length > 0 && messages.length < 5 && (
          <View style={styles.quickSuggest}>
            <FlatList
              data={SUGGESTED_QUESTIONS}
              horizontal
              showsHorizontalScrollIndicator={false}
              keyExtractor={(item) => item}
              contentContainerStyle={styles.quickSuggestList}
              renderItem={({ item }) => (
                <TouchableOpacity style={styles.suggestChip} onPress={() => sendMessage(item)}>
                  <Text style={styles.suggestChipText} numberOfLines={1}>{item}</Text>
                </TouchableOpacity>
              )}
            />
          </View>
        )}

        <View style={styles.inputBar}>
          <TextInput
            style={styles.input}
            placeholder="Ask AI Guru anything..."
            placeholderTextColor={Colors.textMuted}
            value={inputText}
            onChangeText={setInputText}
            multiline
            maxLength={500}
            returnKeyType="send"
            onSubmitEditing={() => sendMessage(inputText)}
          />
          <TouchableOpacity
            style={[styles.sendBtn, (!inputText.trim() || askGuru.isPending) && styles.sendBtnDisabled]}
            onPress={() => sendMessage(inputText)}
            disabled={!inputText.trim() || askGuru.isPending}
          >
            <Ionicons name="send" size={18} color={Colors.cream} />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.cream },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
    backgroundColor: Colors.surface,
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  headerAvatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontFamily: Typography.fontFamily.bold,
    fontSize: 17,
    color: Colors.textPrimary,
  },
  headerSub: {
    fontFamily: Typography.fontFamily.regular,
    fontSize: 11,
    color: Colors.textMuted,
  },
  keyboardWrap: { flex: 1 },
  messageList: { padding: 16, paddingBottom: 10 },
  messageListCentered: { flexGrow: 1 },
  welcomeWrap: { alignItems: 'center', paddingTop: 24, paddingBottom: 16 },
  aiAvatarLarge: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  welcomeTitle: {
    fontFamily: Typography.fontFamily.extraBold,
    fontSize: 26,
    color: Colors.textPrimary,
    marginBottom: 6,
  },
  welcomeSubtitle: {
    fontFamily: Typography.fontFamily.regular,
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: 20,
  },
  promptsGrid: { width: '100%', gap: 10 },
  promptCard: {
    backgroundColor: Colors.surface,
    borderRadius: Theme.radius.lg,
    padding: 14,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    ...Theme.shadow.sm,
  },
  promptCardText: {
    fontFamily: Typography.fontFamily.medium,
    fontSize: 14,
    color: Colors.textPrimary,
  },
  bubbleWrap: { marginBottom: 16 },
  userBubbleWrap: { alignItems: 'flex-end' },
  aiBubbleWrap: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  aiAvatarSmall: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.maroon,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    marginTop: 2,
  },
  bubble: {
    maxWidth: '86%',
    borderRadius: Theme.radius.xl,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  userBubble: {
    backgroundColor: Colors.maroon,
    borderBottomRightRadius: Theme.radius.xs,
  },
  aiBubble: {
    flex: 1,
    backgroundColor: Colors.surface,
    borderTopLeftRadius: Theme.radius.xs,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    ...Theme.shadow.sm,
  },
  bubbleText: {
    fontFamily: Typography.fontFamily.regular,
    fontSize: 14,
    lineHeight: 22,
  },
  userBubbleText: { color: Colors.cream },
  aiBubbleText: { color: Colors.textPrimary },
  sourcesWrap: {
    marginTop: 14,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
  },
  sourcesTitle: {
    fontFamily: Typography.fontFamily.bold,
    fontSize: 11,
    color: Colors.textMuted,
    marginBottom: 8,
  },
  sourcesRow: { gap: 8 },
  sourceChip: {
    backgroundColor: Colors.maroon + '12',
    borderRadius: Theme.radius.full,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderWidth: 1,
    borderColor: Colors.maroon + '25',
  },
  sourceChipText: {
    fontFamily: Typography.fontFamily.semiBold,
    fontSize: 12,
    color: Colors.maroon,
  },
  loadingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 12,
  },
  loadingText: {
    fontFamily: Typography.fontFamily.regular,
    fontSize: 13,
    color: Colors.textMuted,
  },
  quickSuggest: {
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
    paddingVertical: 10,
    backgroundColor: Colors.surface,
  },
  quickSuggestList: { paddingHorizontal: 16, gap: 8 },
  suggestChip: {
    backgroundColor: Colors.cream,
    borderRadius: Theme.radius.full,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    maxWidth: 240,
  },
  suggestChipText: {
    fontFamily: Typography.fontFamily.medium,
    fontSize: 12,
    color: Colors.textSecondary,
  },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 10,
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 8,
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
  },
  input: {
    flex: 1,
    fontFamily: Typography.fontFamily.regular,
    fontSize: 14,
    color: Colors.textPrimary,
    backgroundColor: Colors.cream,
    borderRadius: Theme.radius.xl,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    maxHeight: 100,
  },
  sendBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.maroon,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 2,
  },
  sendBtnDisabled: { opacity: 0.5 },
});
