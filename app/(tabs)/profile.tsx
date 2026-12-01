import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  Switch,
  Linking,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Colors } from '@/constants/Colors';
import { Typography } from '@/constants/Typography';
import { Theme } from '@/constants/Theme';
import { USER_PROFILE } from '@/data/index';

// ─── Stat Card ────────────────────────────────────────────────────────────────
function StatCard({
  value,
  label,
  icon,
  color,
}: {
  value: string | number;
  label: string;
  icon: string;
  color: string;
}) {
  return (
    <View style={styles.statCard}>
      <View style={[styles.statIconBg, { backgroundColor: color + '18' }]}>
        <Ionicons name={icon as any} size={20} color={color} />
      </View>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

// ─── Menu Item ────────────────────────────────────────────────────────────────
function MenuItem({
  icon,
  label,
  subtitle,
  color = Colors.textSecondary,
  onPress,
  showBadge,
}: {
  icon: string;
  label: string;
  subtitle?: string;
  color?: string;
  onPress?: () => void;
  showBadge?: boolean;
}) {
  return (
    <TouchableOpacity style={styles.menuItem} onPress={onPress} activeOpacity={0.75}>
      <View style={[styles.menuIconBg, { backgroundColor: color + '15' }]}>
        <Ionicons name={icon as any} size={20} color={color} />
      </View>
      <View style={styles.menuItemInfo}>
        <Text style={styles.menuLabel}>{label}</Text>
        {subtitle && <Text style={styles.menuSubtitle}>{subtitle}</Text>}
      </View>
      <View style={styles.menuRight}>
        {showBadge && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>New</Text>
          </View>
        )}
        <Ionicons name="chevron-forward" size={16} color={Colors.textMuted} />
      </View>
    </TouchableOpacity>
  );
}

// ─── Achievement Card ─────────────────────────────────────────────────────────
function AchievementBadge({
  title,
  isEarned,
}: {
  title: string;
  isEarned: boolean;
}) {
  return (
    <View style={[styles.achBadge, !isEarned && styles.achBadgeLocked]}>
      <Ionicons
        name={isEarned ? 'trophy' : 'lock-closed-outline'}
        size={20}
        color={isEarned ? Colors.gold : Colors.textMuted}
      />
      <Text style={[styles.achTitle, !isEarned && styles.achTitleLocked]} numberOfLines={2}>
        {title}
      </Text>
    </View>
  );
}

// ─── Main Screen ──────────────────────────────────────────────────────────────
export default function ProfileScreen() {
  const router = useRouter();
  const [notifEnabled, setNotifEnabled] = useState(true);
  const user = USER_PROFILE;

  const levelColors = {
    Beginner: '#2E7D32',
    Intermediate: Colors.gold,
    Advanced: Colors.maroon,
  };
  const levelColor = levelColors[user.level];

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <LinearGradient
          colors={[Colors.maroon, Colors.maroonDark]}
          style={styles.profileHeader}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          {/* Top Row */}
          <View style={styles.profileTopRow}>
            <Text style={styles.profileScreenTitle}>Profile</Text>
            <TouchableOpacity style={styles.settingsBtn} onPress={() => {}}>
              <Ionicons name="settings-outline" size={22} color={Colors.cream} />
            </TouchableOpacity>
          </View>

          {/* Avatar + Info */}
          <View style={styles.avatarSection}>
            <View style={styles.avatarWrap}>
              <LinearGradient
                colors={[Colors.gold, Colors.goldDark]}
                style={styles.avatar}
              >
                <Text style={styles.avatarInitials}>
                  {user.name.split(' ').map(n => n[0]).join('')}
                </Text>
              </LinearGradient>
              <View style={styles.editAvatarBtn}>
                <Ionicons name="camera" size={14} color={Colors.maroon} />
              </View>
            </View>
            <Text style={styles.profileName}>{user.name}</Text>
            <View style={[styles.levelBadge, { backgroundColor: levelColor + '25', borderColor: levelColor + '60' }]}>
              <Ionicons name="star" size={12} color={levelColor} />
              <Text style={[styles.levelText, { color: levelColor }]}>{user.level} Learner</Text>
            </View>
          </View>

          {/* Streak */}
          <View style={styles.streakRow}>
            <Ionicons name="flame" size={18} color={Colors.gold} />
            <Text style={styles.streakText}>
              {user.learningStreak} day learning streak 🔥
            </Text>
          </View>
        </LinearGradient>

        {/* Stats */}
        <View style={styles.statsRow}>
          <StatCard value={user.learningStreak} label="Day Streak" icon="flame" color={Colors.maroon} />
          <StatCard value={user.completedLessons} label="Lessons" icon="school" color={Colors.indigo} />
          <StatCard value={user.savedRaags} label="Saved Raags" icon="musical-notes" color="#2E7D32" />
          <StatCard value={user.savedTaals} label="Saved Taals" icon="radio" color="#E65100" />
        </View>

        {/* Learning Progress */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Learning Progress</Text>
          <View style={styles.progressCard}>
            <View style={styles.progressHeader}>
              <View>
                <Text style={styles.progressTitle}>Total Progress</Text>
                <Text style={styles.progressSub}>
                  {user.totalMinutesLearned} minutes learned
                </Text>
              </View>
              <Text style={styles.progressPercent}>68%</Text>
            </View>
            <View style={styles.progressBarBg}>
              <LinearGradient
                colors={[Colors.maroon, Colors.gold]}
                style={[styles.progressBarFill, { width: '68%' }]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              />
            </View>
            <View style={styles.progressGoals}>
              {[
                { label: 'Raags Explored', value: 12, total: 20 },
                { label: 'Taals Learned', value: 5, total: 8 },
              ].map((g) => (
                <View key={g.label} style={styles.goalItem}>
                  <View style={styles.goalRow}>
                    <Text style={styles.goalLabel}>{g.label}</Text>
                    <Text style={styles.goalValue}>
                      {g.value}/{g.total}
                    </Text>
                  </View>
                  <View style={styles.goalBarBg}>
                    <View
                      style={[
                        styles.goalBarFill,
                        { width: `${(g.value / g.total) * 100}%` as any },
                      ]}
                    />
                  </View>
                </View>
              ))}
            </View>
          </View>
        </View>

        {/* Achievements */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Achievements</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.achRow}>
            {user.achievements.map((ach) => (
              <AchievementBadge key={ach.id} title={ach.title} isEarned={ach.isEarned} />
            ))}
          </ScrollView>
        </View>

        {/* Menu Sections */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>My Content</Text>
          <View style={styles.menuCard}>
            <MenuItem icon="heart" label="Favorites" subtitle={`${user.savedRaags + user.savedTaals} saved items`} color="#B71C1C" onPress={() => router.push('/library' as any)} />
            <View style={styles.menuDivider} />
            <MenuItem icon="time" label="History" subtitle="Recently viewed" color={Colors.indigo} onPress={() => {}} />
            <View style={styles.menuDivider} />
            <MenuItem icon="download" label="Downloads" subtitle="Offline content" color="#2E7D32" onPress={() => {}} showBadge />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Preferences</Text>
          <View style={styles.menuCard}>
            <MenuItem icon="settings" label="Settings" subtitle="App preferences" color={Colors.textSecondary} onPress={() => {}} />
            <View style={styles.menuDivider} />
            <View style={styles.menuItem}>
              <View style={[styles.menuIconBg, { backgroundColor: Colors.indigo + '15' }]}>
                <Ionicons name="notifications-outline" size={20} color={Colors.indigo} />
              </View>
              <View style={styles.menuItemInfo}>
                <Text style={styles.menuLabel}>Notifications</Text>
                <Text style={styles.menuSubtitle}>Daily practice reminders</Text>
              </View>
              <Switch
                value={notifEnabled}
                onValueChange={setNotifEnabled}
                trackColor={{ false: Colors.borderLight, true: Colors.maroon + '60' }}
                thumbColor={notifEnabled ? Colors.maroon : Colors.textMuted}
              />
            </View>
            <View style={styles.menuDivider} />
            <MenuItem icon="moon-outline" label="Appearance" subtitle="Theme & display" color="#6A1B9A" onPress={() => {}} />
            <View style={styles.menuDivider} />
            <MenuItem icon="language-outline" label="Language" subtitle="English" color="#E65100" onPress={() => {}} />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About</Text>
          <View style={styles.menuCard}>
            <MenuItem icon="help-circle-outline" label="Help & Support" color={Colors.textSecondary} onPress={() => {}} />
            <View style={styles.menuDivider} />
            <MenuItem icon="document-text-outline" label="Privacy Policy" color={Colors.textSecondary} onPress={() => {}} />
            <View style={styles.menuDivider} />
            <MenuItem icon="star-outline" label="Rate Raagify" color={Colors.gold} onPress={() => {}} />
            <View style={styles.menuDivider} />
            <MenuItem icon="share-social-outline" label="Share with Friends" color={Colors.maroon} onPress={() => {}} />
          </View>
        </View>

        {/* App Version */}
        <Text style={styles.version}>Raagify v1.0.0 · Built with ❤️ for Indian Classical Music</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.cream },
  scrollContent: { paddingBottom: 32 },

  // Header
  profileHeader: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 28,
  },
  profileTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  profileScreenTitle: {
    fontFamily: Typography.fontFamily.extraBold,
    fontSize: 26,
    color: Colors.cream,
  },
  settingsBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  avatarSection: { alignItems: 'center', marginBottom: 16 },
  avatarWrap: { position: 'relative', marginBottom: 12 },
  avatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  avatarInitials: {
    fontFamily: Typography.fontFamily.extraBold,
    fontSize: 32,
    color: Colors.maroon,
  },
  editAvatarBtn: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.cream,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: Colors.maroon,
  },
  profileName: {
    fontFamily: Typography.fontFamily.bold,
    fontSize: 22,
    color: Colors.cream,
    marginBottom: 8,
  },
  levelBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    borderRadius: Theme.radius.full,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  levelText: { fontFamily: Typography.fontFamily.semiBold, fontSize: 12 },

  streakRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: Theme.radius.full,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  streakText: {
    fontFamily: Typography.fontFamily.semiBold,
    fontSize: 13,
    color: Colors.cream,
  },

  // Stats
  statsRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 8,
    gap: 8,
  },
  statCard: {
    flex: 1,
    backgroundColor: Colors.surface,
    borderRadius: Theme.radius.lg,
    padding: 12,
    alignItems: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    ...Theme.shadow.sm,
  },
  statIconBg: {
    width: 36,
    height: 36,
    borderRadius: Theme.radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statValue: {
    fontFamily: Typography.fontFamily.extraBold,
    fontSize: 18,
    color: Colors.textPrimary,
  },
  statLabel: {
    fontFamily: Typography.fontFamily.regular,
    fontSize: 9,
    color: Colors.textMuted,
    textAlign: 'center',
    letterSpacing: 0.2,
  },

  // Section
  section: { paddingHorizontal: 20, marginBottom: 20 },
  sectionTitle: {
    fontFamily: Typography.fontFamily.bold,
    fontSize: 16,
    color: Colors.textPrimary,
    marginBottom: 12,
  },

  // Progress Card
  progressCard: {
    backgroundColor: Colors.surface,
    borderRadius: Theme.radius.xl,
    padding: 18,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    ...Theme.shadow.sm,
  },
  progressHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  progressTitle: {
    fontFamily: Typography.fontFamily.semiBold,
    fontSize: 15,
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  progressSub: {
    fontFamily: Typography.fontFamily.regular,
    fontSize: 12,
    color: Colors.textMuted,
  },
  progressPercent: {
    fontFamily: Typography.fontFamily.extraBold,
    fontSize: 24,
    color: Colors.maroon,
  },
  progressBarBg: {
    height: 8,
    backgroundColor: Colors.borderLight,
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 16,
  },
  progressBarFill: { height: '100%', borderRadius: 4 },
  progressGoals: { gap: 12 },
  goalItem: { gap: 6 },
  goalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  goalLabel: {
    fontFamily: Typography.fontFamily.medium,
    fontSize: 13,
    color: Colors.textSecondary,
  },
  goalValue: {
    fontFamily: Typography.fontFamily.semiBold,
    fontSize: 13,
    color: Colors.textPrimary,
  },
  goalBarBg: {
    height: 5,
    backgroundColor: Colors.borderLight,
    borderRadius: 3,
    overflow: 'hidden',
  },
  goalBarFill: {
    height: '100%',
    backgroundColor: Colors.maroon,
    borderRadius: 3,
  },

  // Achievements
  achRow: { gap: 10, paddingRight: 4 },
  achBadge: {
    width: 90,
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: Theme.radius.lg,
    padding: 14,
    gap: 6,
    borderWidth: 1.5,
    borderColor: Colors.gold + '50',
    ...Theme.shadow.sm,
  },
  achBadgeLocked: {
    borderColor: Colors.borderLight,
    opacity: 0.6,
  },
  achTitle: {
    fontFamily: Typography.fontFamily.semiBold,
    fontSize: 11,
    color: Colors.textPrimary,
    textAlign: 'center',
    lineHeight: 14,
  },
  achTitleLocked: { color: Colors.textMuted },

  // Menu
  menuCard: {
    backgroundColor: Colors.surface,
    borderRadius: Theme.radius.xl,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    overflow: 'hidden',
    ...Theme.shadow.sm,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 12,
  },
  menuIconBg: {
    width: 38,
    height: 38,
    borderRadius: Theme.radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuItemInfo: { flex: 1 },
  menuLabel: {
    fontFamily: Typography.fontFamily.semiBold,
    fontSize: 14,
    color: Colors.textPrimary,
  },
  menuSubtitle: {
    fontFamily: Typography.fontFamily.regular,
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 1,
  },
  menuRight: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  menuDivider: {
    height: 1,
    backgroundColor: Colors.borderLight,
    marginLeft: 66,
  },
  badge: {
    backgroundColor: Colors.maroon,
    borderRadius: Theme.radius.full,
    paddingHorizontal: 7,
    paddingVertical: 2,
  },
  badgeText: {
    fontFamily: Typography.fontFamily.bold,
    fontSize: 9,
    color: Colors.cream,
    letterSpacing: 0.5,
  },

  version: {
    fontFamily: Typography.fontFamily.regular,
    fontSize: 11,
    color: Colors.textMuted,
    textAlign: 'center',
    marginBottom: 8,
  },
});
