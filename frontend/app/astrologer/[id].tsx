import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ScreenHeader } from "@/src/components/ScreenHeader";
import { ASTROLOGERS } from "@/src/data/astrologers";
import { colors, fonts, radii } from "@/src/theme";

const REVIEWS = [
  {
    id: "r1",
    name: "Priya M.",
    rating: 5,
    text: "He predicted my job change in 3 weeks and it actually happened. Detailed and patient.",
    date: "Feb 06, 2026",
  },
  {
    id: "r2",
    name: "Rahul K.",
    rating: 5,
    text: "Genuine guidance. Helped me with finance remedies that actually worked.",
    date: "Jan 24, 2026",
  },
  {
    id: "r3",
    name: "Sneha T.",
    rating: 4,
    text: "Very kind, good listener. Wish the call was a bit longer.",
    date: "Jan 18, 2026",
  },
];

export default function AstrologerProfile() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const astrologer = ASTROLOGERS.find((a) => a.id === id) ?? ASTROLOGERS[0];

  return (
    <View style={styles.container}>
      <ScreenHeader
        title="Astrologer"
        rightSlot={
          <Pressable hitSlop={10} testID="astrologer-share-button">
            <Ionicons name="share-outline" size={20} color={colors.textPrimary} />
          </Pressable>
        }
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120 + insets.bottom }}
      >
        {/* Hero */}
        <View style={styles.hero}>
          <LinearGradient colors={[colors.surface2, colors.surface1]} style={StyleSheet.absoluteFillObject} />
          <View style={styles.avatarRing}>
            <Image source={{ uri: astrologer.avatar }} style={styles.avatar} contentFit="cover" />
            {astrologer.live && (
              <View style={styles.liveBadge}>
                <View style={styles.liveDot} />
                <Text style={styles.liveText}>LIVE</Text>
              </View>
            )}
          </View>
          <Text style={styles.name}>{astrologer.name}</Text>
          <Text style={styles.specs}>{astrologer.specialties.join(" · ")}</Text>
          <View style={styles.statsRow}>
            <Stat icon="star" value={astrologer.rating.toFixed(1)} label={`${astrologer.reviews}+ reviews`} />
            <View style={styles.statDivider} />
            <Stat icon="time-outline" value={`${astrologer.experienceYears}y`} label="Experience" />
            <View style={styles.statDivider} />
            <Stat icon="language-outline" value={`${astrologer.languages.length}`} label="Languages" />
          </View>
        </View>

        {/* About */}
        <Section title="About">
          <Text style={styles.about}>{astrologer.about}</Text>
        </Section>

        {/* Expertise */}
        <Section title="Expertise">
          <View style={styles.tagRow}>
            {astrologer.specialties.map((s) => (
              <View key={s} style={styles.tag}>
                <Text style={styles.tagText}>{s}</Text>
              </View>
            ))}
          </View>
        </Section>

        {/* Languages */}
        <Section title="Languages">
          <View style={styles.tagRow}>
            {astrologer.languages.map((l) => (
              <View key={l} style={[styles.tag, { backgroundColor: colors.surface2 }]}>
                <Text style={[styles.tagText, { color: colors.textPrimary }]}>{l}</Text>
              </View>
            ))}
          </View>
        </Section>

        {/* Reviews */}
        <Section title="Reviews">
          <View style={{ gap: 12 }} testID="profile-review-list">
            {REVIEWS.map((r) => (
              <View key={r.id} style={styles.review}>
                <View style={styles.reviewTop}>
                  <View style={styles.reviewAvatar}>
                    <Text style={styles.reviewInitial}>{r.name[0]}</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.reviewName}>{r.name}</Text>
                    <View style={{ flexDirection: "row", gap: 2, marginTop: 2 }}>
                      {[...Array(5)].map((_, i) => (
                        <Ionicons
                          key={i}
                          name="star"
                          size={11}
                          color={i < r.rating ? colors.gold : colors.surface3}
                        />
                      ))}
                    </View>
                  </View>
                  <Text style={styles.reviewDate}>{r.date}</Text>
                </View>
                <Text style={styles.reviewText}>{r.text}</Text>
              </View>
            ))}
          </View>
        </Section>
      </ScrollView>

      {/* Sticky bottom action bar */}
      <View style={[styles.bottomBar, { paddingBottom: insets.bottom + 12 }]}>
        <Pressable
          testID="profile-chat-button"
          style={[styles.bottomBtn, styles.bottomBtnOutline]}
          onPress={() => router.push("/chat")}
        >
          <Ionicons name="chatbubbles-outline" size={16} color={colors.gold} />
          <View>
            <Text style={styles.bottomLabel}>Chat</Text>
            <Text style={styles.bottomPrice}>₹{astrologer.pricePerMin}/min</Text>
          </View>
        </Pressable>
        <Pressable
          testID="profile-call-button"
          style={[styles.bottomBtn, { backgroundColor: colors.gold }]}
        >
          <Ionicons name="call" size={16} color={colors.bg} />
          <View>
            <Text style={[styles.bottomLabel, { color: colors.bg }]}>Call Now</Text>
            <Text style={[styles.bottomPrice, { color: colors.bg, opacity: 0.7 }]}>
              ₹{astrologer.pricePerMin}/min
            </Text>
          </View>
        </Pressable>
      </View>
    </View>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {children}
    </View>
  );
}

function Stat({
  icon,
  value,
  label,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  value: string;
  label: string;
}) {
  return (
    <View style={styles.statItem}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
        <Ionicons name={icon} size={12} color={colors.gold} />
        <Text style={styles.statValue}>{value}</Text>
      </View>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  hero: {
    overflow: "hidden",
    marginHorizontal: 24,
    marginTop: 12,
    padding: 24,
    borderRadius: radii.lg,
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.goldBorder,
  },
  avatarRing: {
    width: 120,
    height: 120,
    borderRadius: 60,
    padding: 4,
    borderWidth: 2,
    borderColor: colors.gold,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.surface1,
  },
  avatar: { width: 110, height: 110, borderRadius: 55 },
  liveBadge: {
    position: "absolute",
    bottom: -4,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: colors.liveRed,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  liveDot: { width: 5, height: 5, borderRadius: 3, backgroundColor: "#fff" },
  liveText: { color: "#fff", fontFamily: fonts.bodyBold, fontSize: 9, letterSpacing: 0.5 },
  name: { marginTop: 16, fontFamily: fonts.heading, fontSize: 22, color: colors.textPrimary },
  specs: { fontFamily: fonts.bodyRegular, fontSize: 13, color: colors.gold, marginTop: 4 },
  statsRow: {
    flexDirection: "row",
    marginTop: 18,
    paddingTop: 18,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    width: "100%",
    justifyContent: "space-between",
  },
  statItem: { flex: 1, alignItems: "center", gap: 4 },
  statValue: { fontFamily: fonts.heading, fontSize: 16, color: colors.textPrimary },
  statLabel: { fontFamily: fonts.bodyRegular, fontSize: 11, color: colors.textSecondary },
  statDivider: { width: 1, backgroundColor: colors.border },
  section: { paddingHorizontal: 24, marginTop: 24 },
  sectionTitle: {
    fontFamily: fonts.bodyBold,
    fontSize: 11,
    color: colors.gold,
    letterSpacing: 1.5,
    marginBottom: 10,
    textTransform: "uppercase",
  },
  about: { fontFamily: fonts.bodyRegular, fontSize: 14, color: colors.textSecondary, lineHeight: 22 },
  tagRow: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  tag: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: radii.pill,
    backgroundColor: colors.goldDim,
    borderWidth: 1,
    borderColor: colors.goldBorder,
  },
  tagText: { fontFamily: fonts.bodyBold, fontSize: 12, color: colors.gold },
  review: {
    backgroundColor: colors.surface1,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
    gap: 8,
  },
  reviewTop: { flexDirection: "row", alignItems: "center", gap: 10 },
  reviewAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.surface2,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: colors.goldBorder,
  },
  reviewInitial: { fontFamily: fonts.heading, color: colors.gold, fontSize: 16 },
  reviewName: { fontFamily: fonts.bodyBold, color: colors.textPrimary, fontSize: 13 },
  reviewDate: { fontFamily: fonts.bodyRegular, fontSize: 11, color: colors.textSecondary },
  reviewText: { fontFamily: fonts.bodyRegular, fontSize: 13, color: colors.textSecondary, lineHeight: 20 },
  bottomBar: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: colors.surface1,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingHorizontal: 16,
    paddingTop: 12,
    flexDirection: "row",
    gap: 10,
  },
  bottomBtn: {
    flex: 1,
    height: 56,
    borderRadius: radii.pill,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  bottomBtnOutline: { borderWidth: 1, borderColor: colors.gold, backgroundColor: colors.surface2 },
  bottomLabel: { fontFamily: fonts.bodyBold, fontSize: 13, color: colors.gold },
  bottomPrice: { fontFamily: fonts.bodyRegular, fontSize: 10, color: colors.textSecondary },
});
