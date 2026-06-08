import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import type { ComponentProps } from "react";
import { useRouter } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { BottomTabBar } from "@/src/components/BottomTabBar";
import { colors, fonts, radii } from "@/src/theme";

type MenuItem = {
  id: string;
  label: string;
  icon: ComponentProps<typeof Ionicons>["name"];
  trail?: string;
  route?: string;
  destructive?: boolean;
};

const ACCOUNT: MenuItem[] = [
  { id: "orders", label: "My Orders", icon: "bag-outline", trail: "3 active" },
  { id: "kundali", label: "Saved Kundali", icon: "planet-outline", trail: "4 saved", route: "/kundali" },
  { id: "remedies", label: "My Remedies", icon: "sparkles-outline", trail: "2 active" },
  { id: "wallet", label: "Wallet", icon: "wallet-outline", trail: "₹ 1,250", route: "/wallet" },
];
const SUPPORT: MenuItem[] = [
  { id: "settings", label: "Settings", icon: "settings-outline" },
  { id: "language", label: "Language", icon: "language-outline", trail: "English" },
  { id: "help", label: "Help & Support", icon: "help-circle-outline" },
  { id: "about", label: "About Astro Mantra", icon: "information-circle-outline" },
  { id: "logout", label: "Sign Out", icon: "log-out-outline", destructive: true },
];

export default function Profile() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <ScrollView
        style={{ paddingTop: insets.top }}
        contentContainerStyle={{ paddingBottom: 120 + insets.bottom }}
        showsVerticalScrollIndicator={false}
      >
      <View style={styles.header}>
        <Text style={styles.eyebrow}>YOUR ACCOUNT</Text>
        <Text style={styles.title}>Profile</Text>
      </View>

      <View style={styles.userCard}>
        <View style={styles.userAvatar}>
          <Text style={styles.userAvatarText}>A</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.userName}>Anaya Sharma</Text>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 6, marginTop: 4 }}>
            <Ionicons name="call-outline" size={12} color={colors.textSecondary} />
            <Text style={styles.userPhone}>+91 98xxx 21042</Text>
          </View>
          <View style={styles.signRow}>
            <MaterialCommunityIcons name="zodiac-leo" size={14} color={colors.gold} />
            <Text style={styles.signText}>Leo · Fire Sign</Text>
          </View>
        </View>
        <Pressable style={styles.editBtn} testID="profile-edit-button">
          <Ionicons name="pencil-outline" size={16} color={colors.gold} />
        </Pressable>
      </View>

      <View style={styles.statsRow}>
        {[
          { label: "Consults", value: "12" },
          { label: "Reports", value: "3" },
          { label: "Kundalis", value: "4" },
        ].map((s) => (
          <View key={s.label} style={styles.statCard}>
            <Text style={styles.statValue}>{s.value}</Text>
            <Text style={styles.statLabel}>{s.label}</Text>
          </View>
        ))}
      </View>

      <MenuSection title="Account" items={ACCOUNT} onPress={(it) => it.route && router.push(it.route as never)} />
      <MenuSection title="Preferences" items={SUPPORT} onPress={() => {}} />

      <Text style={styles.version}>Astro Mantra · v1.0.0</Text>
      </ScrollView>
      <BottomTabBar />
    </View>
  );
}

function MenuSection({
  title,
  items,
  onPress,
}: {
  title: string;
  items: MenuItem[];
  onPress: (it: MenuItem) => void;
}) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <View style={styles.menuCard}>
        {items.map((item, i) => (
          <Pressable
            key={item.id}
            onPress={() => onPress(item)}
            testID={`settings-${item.id}-link`}
            style={[styles.menuItem, i < items.length - 1 && styles.menuItemBorder]}
          >
            <View
              style={[
                styles.menuIconWrap,
                item.destructive && { backgroundColor: "rgba(207, 102, 121, 0.15)" },
              ]}
            >
              <Ionicons
                name={item.icon}
                size={18}
                color={item.destructive ? colors.error : colors.gold}
              />
            </View>
            <Text style={[styles.menuLabel, item.destructive && { color: colors.error }]}>
              {item.label}
            </Text>
            {item.trail ? <Text style={styles.menuTrail}>{item.trail}</Text> : null}
            <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  header: { paddingHorizontal: 24, paddingTop: 8 },
  eyebrow: { fontFamily: fonts.bodyBold, fontSize: 10, color: colors.gold, letterSpacing: 1.8, marginBottom: 4 },
  title: { fontFamily: fonts.heading, fontSize: 28, color: colors.textPrimary },
  userCard: {
    margin: 24,
    flexDirection: "row",
    alignItems: "center",
    padding: 18,
    gap: 14,
    backgroundColor: colors.surface1,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.goldBorder,
  },
  userAvatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.surface2,
    borderWidth: 2,
    borderColor: colors.gold,
    alignItems: "center",
    justifyContent: "center",
  },
  userAvatarText: { fontFamily: fonts.heading, color: colors.gold, fontSize: 26 },
  userName: { fontFamily: fonts.heading, fontSize: 20, color: colors.textPrimary },
  userPhone: { fontFamily: fonts.bodyRegular, fontSize: 12, color: colors.textSecondary },
  signRow: { flexDirection: "row", alignItems: "center", gap: 6, marginTop: 6 },
  signText: { fontFamily: fonts.bodyBold, fontSize: 11, color: colors.gold, letterSpacing: 0.5 },
  editBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.surface2,
    borderWidth: 1,
    borderColor: colors.goldBorder,
    alignItems: "center",
    justifyContent: "center",
  },
  statsRow: {
    flexDirection: "row",
    paddingHorizontal: 24,
    gap: 12,
    marginBottom: 16,
  },
  statCard: {
    flex: 1,
    padding: 14,
    borderRadius: radii.md,
    backgroundColor: colors.surface1,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    gap: 4,
  },
  statValue: { fontFamily: fonts.heading, fontSize: 22, color: colors.gold },
  statLabel: { fontFamily: fonts.bodyRegular, fontSize: 11, color: colors.textSecondary },
  section: { paddingHorizontal: 24, marginTop: 8 },
  sectionTitle: {
    fontFamily: fonts.bodyBold,
    fontSize: 11,
    color: colors.textSecondary,
    letterSpacing: 1.5,
    marginBottom: 10,
    textTransform: "uppercase",
  },
  menuCard: {
    backgroundColor: colors.surface1,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: "hidden",
    marginBottom: 16,
  },
  menuItem: { flexDirection: "row", alignItems: "center", paddingHorizontal: 14, paddingVertical: 14, gap: 12 },
  menuItemBorder: { borderBottomWidth: 1, borderBottomColor: colors.border },
  menuIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.goldDim,
    alignItems: "center",
    justifyContent: "center",
  },
  menuLabel: { flex: 1, fontFamily: fonts.bodyBold, fontSize: 14, color: colors.textPrimary },
  menuTrail: { fontFamily: fonts.bodyRegular, fontSize: 12, color: colors.textSecondary },
  version: { textAlign: "center", marginTop: 12, color: colors.textMuted, fontFamily: fonts.bodyRegular, fontSize: 11 },
});
