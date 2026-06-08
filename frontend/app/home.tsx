import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import {
  Dimensions,
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { AstrologerCard } from "@/src/components/AstrologerCard";
import { BottomTabBar } from "@/src/components/BottomTabBar";
import { Card } from "@/src/components/Card";
import { SectionHeader } from "@/src/components/SectionHeader";
import { ZodiacBadge } from "@/src/components/ZodiacBadge";
import { ASTROLOGERS } from "@/src/data/astrologers";
import { FESTIVALS } from "@/src/data/festivals";
import { SERVICES } from "@/src/data/services";
import { ZODIAC_SIGNS } from "@/src/data/zodiac";
import { colors, fonts, radii } from "@/src/theme";

const SCREEN_WIDTH = Dimensions.get("window").width;

export default function Home() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [activeSign, setActiveSign] = useState("leo");

  const sign = useMemo(
    () => ZODIAC_SIGNS.find((s) => s.id === activeSign) ?? ZODIAC_SIGNS[0],
    [activeSign],
  );

  const liveAstrologers = ASTROLOGERS.filter((a) => a.live);
  const featured = ASTROLOGERS.slice(0, 3);

  return (
    <View style={styles.container}>
      {/* Sticky header */}
      <LinearGradient
        colors={[colors.surface1, colors.bg]}
        style={[styles.header, { paddingTop: insets.top + 12 }]}
      >
        <View style={styles.headerRow}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>A</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.greet}>Namaste,</Text>
            <Text style={styles.userName} numberOfLines={1}>Anaya Sharma</Text>
          </View>
          <Pressable
            testID="home-wallet-button"
            style={styles.walletBtn}
            onPress={() => router.push("/wallet")}
          >
            <MaterialCommunityIcons name="wallet-outline" size={16} color={colors.gold} />
            <Text style={styles.walletAmount}>₹ 1,250</Text>
          </Pressable>
          <Pressable style={styles.iconBtn} testID="home-notifications">
            <Ionicons name="notifications-outline" size={20} color={colors.textPrimary} />
            <View style={styles.notifDot} />
          </Pressable>
        </View>
      </LinearGradient>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120 + insets.bottom }}
      >
        {/* Horoscope card */}
        <View style={styles.section}>
          <Card highlighted padding="lg" testID="home-horoscope-card">
            <View style={styles.horoTop}>
              <View style={{ flex: 1 }}>
                <Text style={styles.eyebrow}>DAILY HOROSCOPE</Text>
                <Text style={styles.horoTitle}>{sign.name}</Text>
                <Text style={styles.horoDates}>{sign.dates}</Text>
              </View>
              <ZodiacBadge sign={sign} size={72} />
            </View>
            <Text style={styles.horoText}>
              The stars favour bold decisions today. A long-pending opportunity in your career
              house finally aligns — trust your intuition before the day ends.
            </Text>
            <View style={styles.horoStats}>
              {[
                { label: "Love", value: 86 },
                { label: "Career", value: 72 },
                { label: "Wealth", value: 64 },
                { label: "Health", value: 79 },
              ].map((m) => (
                <View key={m.label} style={styles.statItem}>
                  <Text style={styles.statValue}>{m.value}</Text>
                  <Text style={styles.statLabel}>{m.label}</Text>
                </View>
              ))}
            </View>
          </Card>
        </View>

        {/* Zodiac selector */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.zodiacRow}
        >
          {ZODIAC_SIGNS.map((z) => {
            const active = z.id === activeSign;
            return (
              <Pressable
                key={z.id}
                onPress={() => setActiveSign(z.id)}
                style={[styles.zodiacChip, active && styles.zodiacChipActive]}
                testID={`zodiac-${z.id}`}
              >
                <Text style={[styles.zodiacGlyph, active && { color: colors.bg }]}>{z.symbol}</Text>
                <Text style={[styles.zodiacName, active && { color: colors.bg }]}>{z.name}</Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {/* Services Bento */}
        <View style={styles.section}>
          <SectionHeader eyebrow="EXPLORE" title="Our Services" />
          <View style={styles.servicesGrid}>
            {SERVICES.map((svc) => (
              <Pressable
                key={svc.id}
                style={styles.serviceCard}
                onPress={() => router.push(svc.route as never)}
                testID={`home-service-${svc.id}`}
              >
                <View style={styles.serviceIconWrap}>
                  <Ionicons name={svc.icon} size={22} color={colors.gold} />
                </View>
                <Text style={styles.serviceLabel}>{svc.label}</Text>
                <Text style={styles.serviceCaption} numberOfLines={1}>{svc.caption}</Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Live now */}
        <View style={styles.section}>
          <SectionHeader
            eyebrow="LIVE NOW"
            title="Astrologers Online"
            action={
              <Pressable onPress={() => router.push("/call")} testID="home-view-all-live">
                <Text style={styles.linkAction}>View all →</Text>
              </Pressable>
            }
          />
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={liveAstrologers}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ gap: 14, paddingRight: 24 }}
            renderItem={({ item }) => (
              <Pressable
                testID={`home-live-${item.id}`}
                style={styles.liveCard}
                onPress={() => router.push(`/astrologer/${item.id}`)}
              >
                <View style={styles.liveAvatarWrap}>
                  <Image source={{ uri: item.avatar }} style={styles.liveAvatar} contentFit="cover" />
                  <View style={styles.liveBadge}>
                    <View style={styles.liveDot} />
                    <Text style={styles.liveBadgeText}>LIVE</Text>
                  </View>
                </View>
                <Text style={styles.liveName} numberOfLines={1}>{item.name.split(" ")[0]} {item.name.split(" ")[1]?.[0]}.</Text>
                <Text style={styles.livePrice}>₹{item.pricePerMin}/min</Text>
              </Pressable>
            )}
          />
        </View>

        {/* Featured astrologers */}
        <View style={styles.section}>
          <SectionHeader eyebrow="HANDPICKED" title="Top Astrologers" />
          <View style={{ gap: 12 }}>
            {featured.map((a) => (
              <AstrologerCard key={a.id} astrologer={a} testID={`home-astrologer-${a.id}`} />
            ))}
          </View>
        </View>

        {/* Festivals */}
        <View style={styles.section}>
          <SectionHeader eyebrow="UPCOMING" title="Sacred Festivals" />
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 14 }}
          >
            {FESTIVALS.map((f) => (
              <View key={f.id} style={[styles.festivalCard, { width: SCREEN_WIDTH * 0.78 }]}>
                <Image source={{ uri: f.image }} style={StyleSheet.absoluteFillObject} contentFit="cover" />
                <LinearGradient
                  colors={["rgba(10,5,18,0.1)", "rgba(10,5,18,0.95)"]}
                  style={StyleSheet.absoluteFillObject}
                />
                <View style={styles.festivalContent}>
                  <Text style={styles.festivalDate}>{f.date}</Text>
                  <Text style={styles.festivalName}>{f.name}</Text>
                  <Text style={styles.festivalDesc} numberOfLines={2}>{f.description}</Text>
                </View>
              </View>
            ))}
          </ScrollView>
        </View>
      </ScrollView>
      <BottomTabBar />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderColor: colors.border,
  },
  headerRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.surface2,
    borderWidth: 1,
    borderColor: colors.goldBorder,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: { fontFamily: fonts.heading, color: colors.gold, fontSize: 20 },
  greet: { fontFamily: fonts.bodyRegular, color: colors.textSecondary, fontSize: 12 },
  userName: { fontFamily: fonts.heading, color: colors.textPrimary, fontSize: 18 },
  walletBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: radii.pill,
    backgroundColor: colors.surface2,
    borderWidth: 1,
    borderColor: colors.goldBorder,
  },
  walletAmount: { fontFamily: fonts.bodyBold, color: colors.gold, fontSize: 13 },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.surface2,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  notifDot: { position: "absolute", top: 9, right: 11, width: 8, height: 8, borderRadius: 4, backgroundColor: colors.gold },
  section: { paddingHorizontal: 24, marginTop: 24 },
  eyebrow: { fontFamily: fonts.bodyBold, fontSize: 10, color: colors.gold, letterSpacing: 1.8, marginBottom: 6 },
  horoTop: { flexDirection: "row", alignItems: "center", gap: 12, marginBottom: 12 },
  horoTitle: { fontFamily: fonts.heading, fontSize: 28, color: colors.textPrimary },
  horoDates: { fontFamily: fonts.bodyRegular, fontSize: 12, color: colors.textSecondary, marginTop: 2 },
  horoText: { fontFamily: fonts.bodyRegular, fontSize: 14, color: colors.textSecondary, lineHeight: 22 },
  horoStats: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 18,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  statItem: { alignItems: "center", gap: 4 },
  statValue: { fontFamily: fonts.heading, fontSize: 20, color: colors.gold },
  statLabel: { fontFamily: fonts.bodyRegular, fontSize: 11, color: colors.textSecondary },
  zodiacRow: { paddingHorizontal: 24, paddingVertical: 20, gap: 10 },
  zodiacChip: {
    flexShrink: 0,
    width: 76,
    paddingVertical: 12,
    borderRadius: 16,
    backgroundColor: colors.surface1,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    gap: 4,
  },
  zodiacChipActive: { backgroundColor: colors.gold, borderColor: colors.gold },
  zodiacGlyph: { fontFamily: fonts.heading, fontSize: 22, color: colors.gold },
  zodiacName: { fontFamily: fonts.bodyBold, fontSize: 11, color: colors.textSecondary },
  servicesGrid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", rowGap: 12 },
  serviceCard: {
    width: "31.5%",
    paddingVertical: 18,
    paddingHorizontal: 10,
    borderRadius: radii.md,
    backgroundColor: colors.surface1,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    gap: 8,
  },
  serviceIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.goldDim,
    alignItems: "center",
    justifyContent: "center",
  },
  serviceLabel: { fontFamily: fonts.bodyBold, fontSize: 13, color: colors.textPrimary },
  serviceCaption: { fontFamily: fonts.bodyRegular, fontSize: 10, color: colors.textSecondary },
  linkAction: { fontFamily: fonts.bodyBold, fontSize: 12, color: colors.gold },
  liveCard: {
    width: 110,
    backgroundColor: colors.surface1,
    borderRadius: radii.md,
    padding: 10,
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.border,
    gap: 6,
  },
  liveAvatarWrap: { position: "relative" },
  liveAvatar: { width: 72, height: 72, borderRadius: 36, borderWidth: 2, borderColor: colors.gold },
  liveBadge: {
    position: "absolute",
    bottom: -6,
    alignSelf: "center",
    left: "50%",
    transform: [{ translateX: -22 }],
    backgroundColor: colors.liveRed,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
  },
  liveDot: { width: 5, height: 5, borderRadius: 3, backgroundColor: "#fff" },
  liveBadgeText: { color: "#fff", fontFamily: fonts.bodyBold, fontSize: 9, letterSpacing: 0.5 },
  liveName: { marginTop: 6, fontFamily: fonts.bodyBold, fontSize: 12, color: colors.textPrimary, textAlign: "center" },
  livePrice: { fontFamily: fonts.bodyBold, fontSize: 11, color: colors.gold },
  festivalCard: {
    height: 160,
    borderRadius: radii.lg,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: colors.goldBorder,
  },
  festivalContent: { flex: 1, justifyContent: "flex-end", padding: 18, gap: 4 },
  festivalDate: { color: colors.gold, fontFamily: fonts.bodyBold, fontSize: 11, letterSpacing: 1.5 },
  festivalName: { color: colors.textPrimary, fontFamily: fonts.heading, fontSize: 22 },
  festivalDesc: { color: colors.textSecondary, fontFamily: fonts.bodyRegular, fontSize: 12, lineHeight: 18 },
});
