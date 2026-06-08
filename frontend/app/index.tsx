import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useEffect, useRef } from "react";
import { Animated, Easing, Platform, StyleSheet, Text, View } from "react-native";

import { colors, fonts } from "@/src/theme";

export default function SplashScreenView() {
  const router = useRouter();
  const fade = useRef(new Animated.Value(0)).current;
  const rotate = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fade, {
      toValue: 1,
      duration: 900,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: Platform.OS !== "web",
    }).start();
    Animated.loop(
      Animated.timing(rotate, {
        toValue: 1,
        duration: 16000,
        easing: Easing.linear,
        useNativeDriver: Platform.OS !== "web",
      }),
    ).start();

    const t = setTimeout(() => router.replace("/onboarding"), 1900);
    return () => clearTimeout(t);
  }, [router, fade, rotate]);

  const spin = rotate.interpolate({ inputRange: [0, 1], outputRange: ["0deg", "360deg"] });

  return (
    <LinearGradient
      colors={[colors.bg, "#1a0a2e", colors.bg]}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <Animated.View style={[styles.center, { opacity: fade }]} testID="splash-screen">
        <Animated.View style={[styles.ringOuter, { transform: [{ rotate: spin }] }]}>
          <View style={styles.ringTick} />
          <View style={[styles.ringTick, styles.tickRight]} />
          <View style={[styles.ringTick, styles.tickBottom]} />
          <View style={[styles.ringTick, styles.tickLeft]} />
        </Animated.View>
        <View style={styles.ringInner}>
          <MaterialCommunityIcons name="star-four-points" size={42} color={colors.gold} />
        </View>
        <Text style={styles.brand}>Astro Mantra</Text>
        <View style={styles.tagRow}>
          <Ionicons name="sparkles" size={12} color={colors.gold} />
          <Text style={styles.tag}>YOUR COSMIC COMPANION</Text>
          <Ionicons name="sparkles" size={12} color={colors.gold} />
        </View>
      </Animated.View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center" },
  center: { alignItems: "center" },
  ringOuter: {
    position: "absolute",
    width: 220,
    height: 220,
    borderRadius: 110,
    borderWidth: 1,
    borderColor: "rgba(212, 175, 55, 0.25)",
  },
  ringTick: { position: "absolute", top: -3, left: "50%", width: 6, height: 6, borderRadius: 3, backgroundColor: colors.gold, marginLeft: -3 },
  tickRight: { top: "50%", left: undefined, right: -3, marginLeft: 0, marginTop: -3 },
  tickBottom: { top: undefined, bottom: -3, left: "50%", marginLeft: -3 },
  tickLeft: { top: "50%", left: -3, marginLeft: 0, marginTop: -3 },
  ringInner: {
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 1,
    borderColor: colors.goldBorder,
    backgroundColor: colors.surface1,
    alignItems: "center",
    justifyContent: "center",
  },
  brand: {
    marginTop: 28,
    fontFamily: fonts.heading,
    color: colors.textPrimary,
    fontSize: 36,
    letterSpacing: 0.5,
  },
  tagRow: { flexDirection: "row", alignItems: "center", gap: 10, marginTop: 8 },
  tag: { fontFamily: fonts.bodyBold, color: colors.gold, fontSize: 11, letterSpacing: 2.5 },
});
