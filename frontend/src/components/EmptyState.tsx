import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";

import { colors, fonts } from "@/src/theme";

export function EmptyState({
  icon = "sparkles-outline",
  title,
  subtitle,
}: {
  icon?: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle?: string;
}) {
  return (
    <View style={styles.wrap} testID="empty-state">
      <View style={styles.circle}>
        <Ionicons name={icon} size={36} color={colors.gold} />
      </View>
      <Text style={styles.title}>{title}</Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: "center", paddingHorizontal: 32, paddingVertical: 48, gap: 12 },
  circle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: colors.surface1,
    borderWidth: 1,
    borderColor: colors.goldBorder,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  title: { fontFamily: fonts.heading, fontSize: 20, color: colors.textPrimary, textAlign: "center" },
  subtitle: { fontFamily: fonts.bodyRegular, fontSize: 14, color: colors.textSecondary, textAlign: "center", lineHeight: 20 },
});
