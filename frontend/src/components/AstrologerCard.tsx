import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

import type { Astrologer } from "@/src/data/astrologers";
import { colors, fonts, radii } from "@/src/theme";

export function AstrologerCard({ astrologer, testID }: { astrologer: Astrologer; testID?: string }) {
  const router = useRouter();
  return (
    <Pressable
      testID={testID}
      style={styles.card}
      onPress={() => router.push(`/astrologer/${astrologer.id}`)}
    >
      <View style={styles.avatarWrap}>
        <Image source={{ uri: astrologer.avatar }} style={styles.avatar} contentFit="cover" />
        <View style={[styles.statusDot, { backgroundColor: astrologer.online ? colors.success : colors.textMuted }]} />
        {astrologer.live ? (
          <View style={styles.liveBadge}>
            <Text style={styles.liveText}>LIVE</Text>
          </View>
        ) : null}
      </View>

      <View style={{ flex: 1, gap: 4 }}>
        <Text style={styles.name} numberOfLines={1}>{astrologer.name}</Text>
        <Text style={styles.spec} numberOfLines={1}>
          {astrologer.specialties.join(" · ")}
        </Text>
        <Text style={styles.langs} numberOfLines={1}>
          {astrologer.languages.join(", ")}
        </Text>
        <View style={styles.metaRow}>
          <View style={styles.metaItem}>
            <Ionicons name="star" size={12} color={colors.gold} />
            <Text style={styles.metaText}>{astrologer.rating.toFixed(1)}</Text>
          </View>
          <Text style={styles.divider}>·</Text>
          <Text style={styles.metaText}>{astrologer.experienceYears}y exp</Text>
          <Text style={styles.divider}>·</Text>
          <Text style={styles.metaText}>{astrologer.reviews.toLocaleString()} reviews</Text>
        </View>
      </View>

      <View style={{ alignItems: "flex-end", gap: 8 }}>
        <Text style={styles.price}>₹{astrologer.pricePerMin}/min</Text>
        <Pressable
          testID={`astrologer-chat-${astrologer.id}`}
          style={styles.chatBtn}
          onPress={() => router.push(`/astrologer/${astrologer.id}`)}
        >
          <Ionicons name="chatbubble-ellipses-outline" size={14} color={colors.bg} />
          <Text style={styles.chatLabel}>Chat</Text>
        </Pressable>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    gap: 14,
    padding: 16,
    backgroundColor: colors.surface1,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
  },
  avatarWrap: { position: "relative" },
  avatar: { width: 64, height: 64, borderRadius: 32, backgroundColor: colors.surface3 },
  statusDot: {
    position: "absolute",
    right: 2,
    bottom: 2,
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: colors.surface1,
  },
  liveBadge: {
    position: "absolute",
    top: -4,
    left: -4,
    backgroundColor: colors.liveRed,
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  liveText: { color: "#fff", fontSize: 9, fontFamily: fonts.bodyBold, letterSpacing: 0.5 },
  name: { fontFamily: fonts.heading, color: colors.textPrimary, fontSize: 16 },
  spec: { fontFamily: fonts.bodyRegular, color: colors.gold, fontSize: 12 },
  langs: { fontFamily: fonts.bodyRegular, color: colors.textSecondary, fontSize: 12 },
  metaRow: { flexDirection: "row", alignItems: "center", gap: 6, marginTop: 2 },
  metaItem: { flexDirection: "row", alignItems: "center", gap: 3 },
  metaText: { fontFamily: fonts.bodyRegular, fontSize: 11, color: colors.textSecondary },
  divider: { color: colors.textMuted, fontSize: 11 },
  price: { fontFamily: fonts.bodyBold, color: colors.gold, fontSize: 14 },
  chatBtn: {
    backgroundColor: colors.gold,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: radii.pill,
  },
  chatLabel: { fontFamily: fonts.bodyBold, color: colors.bg, fontSize: 12 },
});
