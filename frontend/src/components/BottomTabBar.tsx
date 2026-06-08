import { Ionicons } from "@expo/vector-icons";
import { usePathname, useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { colors, fonts } from "@/src/theme";

type Tab = {
  id: string;
  label: string;
  route: string;
  icon: keyof typeof Ionicons.glyphMap;
  iconActive: keyof typeof Ionicons.glyphMap;
};

const TABS: Tab[] = [
  { id: "home", label: "Home", route: "/home", icon: "home-outline", iconActive: "home" },
  { id: "call", label: "Live", route: "/call", icon: "videocam-outline", iconActive: "videocam" },
  { id: "chat", label: "Chat", route: "/chat", icon: "chatbubbles-outline", iconActive: "chatbubbles" },
  { id: "reports", label: "Reports", route: "/reports", icon: "document-text-outline", iconActive: "document-text" },
  { id: "profile", label: "Profile", route: "/profile", icon: "person-outline", iconActive: "person" },
];

export function BottomTabBar() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const pathname = usePathname();

  return (
    <View
      style={[
        styles.bar,
        { paddingBottom: Math.max(insets.bottom, 12), height: 72 + Math.max(insets.bottom, 12) },
      ]}
    >
      {TABS.map((t) => {
        const active = pathname === t.route;
        return (
          <Pressable
            key={t.id}
            testID={`tab-${t.id}`}
            style={styles.tab}
            onPress={() => router.replace(t.route as never)}
          >
            <Ionicons
              name={active ? t.iconActive : t.icon}
              size={22}
              color={active ? colors.gold : colors.textSecondary}
            />
            <Text style={[styles.label, active && styles.labelActive]}>{t.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: "row",
    alignItems: "center",
    paddingTop: 10,
    backgroundColor: colors.surface1,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
  },
  tab: { flex: 1, alignItems: "center", gap: 4 },
  label: {
    fontFamily: fonts.bodyBold,
    fontSize: 10,
    color: colors.textSecondary,
    letterSpacing: 0.4,
  },
  labelActive: { color: colors.gold },
});
