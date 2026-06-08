import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useRef, useState } from "react";
import { Dimensions, FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Button } from "@/src/components/Button";
import { colors, fonts } from "@/src/theme";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

const SLIDES = [
  {
    image: "https://images.pexels.com/photos/6931870/pexels-photo-6931870.jpeg?w=900",
    eyebrow: "WELCOME TO ASTRO MANTRA",
    title: "Discover Your\nCosmic Path",
    description: "Trusted Vedic astrologers, tarot readers and numerologists, just a tap away — anytime you need clarity.",
  },
  {
    image: "https://images.pexels.com/photos/27977090/pexels-photo-27977090.jpeg?w=900",
    eyebrow: "PERSONALISED FOR YOU",
    title: "Read Your\nBirth Chart",
    description: "Generate a detailed Kundali and unlock insights into love, career, wealth and karma.",
  },
  {
    image: "https://images.pexels.com/photos/7952546/pexels-photo-7952546.jpeg?w=900",
    eyebrow: "CONNECT INSTANTLY",
    title: "Chat & Call\nLive Astrologers",
    description: "Talk to verified experts in 14+ languages with real-time chat and calls.",
  },
];

export default function Onboarding() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const listRef = useRef<FlatList>(null);
  const [index, setIndex] = useState(0);

  const onNext = () => {
    if (index < SLIDES.length - 1) {
      listRef.current?.scrollToIndex({ index: index + 1, animated: true });
    } else {
      router.replace("/login");
    }
  };

  return (
    <View style={styles.container}>
      <FlatList
        ref={listRef}
        data={SLIDES}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(_, i) => String(i)}
        onMomentumScrollEnd={(e) =>
          setIndex(Math.round(e.nativeEvent.contentOffset.x / SCREEN_WIDTH))
        }
        renderItem={({ item }) => (
          <View style={{ width: SCREEN_WIDTH, height: "100%" }}>
            <Image
              source={{ uri: item.image }}
              style={StyleSheet.absoluteFillObject}
              contentFit="cover"
              transition={300}
            />
            <LinearGradient
              colors={["rgba(10,5,18,0.2)", "rgba(10,5,18,0.85)", colors.bg]}
              locations={[0, 0.55, 1]}
              style={StyleSheet.absoluteFillObject}
            />
            <View style={[styles.content, { paddingBottom: insets.bottom + 200 }]}>
              <Text style={styles.eyebrow}>{item.eyebrow}</Text>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.description}>{item.description}</Text>
            </View>
          </View>
        )}
      />

      <Pressable
        onPress={() => router.replace("/login")}
        style={[styles.skip, { top: insets.top + 16 }]}
        testID="onboarding-skip-button"
        hitSlop={10}
      >
        <Text style={styles.skipText}>Skip</Text>
        <Ionicons name="chevron-forward" size={14} color={colors.textSecondary} />
      </Pressable>

      <View style={[styles.bottomBar, { paddingBottom: insets.bottom + 24 }]}>
        <View style={styles.dots}>
          {SLIDES.map((_, i) => (
            <View key={i} style={[styles.dot, i === index && styles.dotActive]} />
          ))}
        </View>
        <Button
          testID="onboarding-next-button"
          title={index === SLIDES.length - 1 ? "Get Started" : "Continue"}
          onPress={onNext}
          rightIcon={<Ionicons name="arrow-forward" size={16} color={colors.bg} />}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  content: { flex: 1, justifyContent: "flex-end", paddingHorizontal: 24 },
  eyebrow: { color: colors.gold, fontFamily: fonts.bodyBold, letterSpacing: 2.4, fontSize: 11, marginBottom: 12 },
  title: { color: colors.textPrimary, fontFamily: fonts.heading, fontSize: 40, lineHeight: 48 },
  description: { color: colors.textSecondary, fontFamily: fonts.bodyRegular, fontSize: 15, lineHeight: 24, marginTop: 14 },
  skip: { position: "absolute", right: 20, flexDirection: "row", alignItems: "center", gap: 4, padding: 8 },
  skipText: { color: colors.textSecondary, fontFamily: fonts.bodyBold, fontSize: 13 },
  bottomBar: { position: "absolute", left: 0, right: 0, bottom: 0, paddingHorizontal: 24, gap: 20 },
  dots: { flexDirection: "row", justifyContent: "center", gap: 8 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.surface3 },
  dotActive: { width: 24, backgroundColor: colors.gold },
});
