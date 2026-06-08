import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { Button } from "@/src/components/Button";
import { Card } from "@/src/components/Card";
import { Input } from "@/src/components/Input";
import { ScreenHeader } from "@/src/components/ScreenHeader";
import { colors, fonts, radii } from "@/src/theme";

const GENDERS = ["Male", "Female", "Other"] as const;

export default function Kundali() {
  const [name, setName] = useState("");
  const [gender, setGender] = useState<(typeof GENDERS)[number]>("Female");
  const [dob, setDob] = useState("");
  const [tob, setTob] = useState("");
  const [pob, setPob] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = () => {
    setSubmitted(true);
  };

  return (
    <View style={styles.container}>
      <ScreenHeader title="Free Kundali" />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
        keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 24}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.hero}>
            <LinearGradient
              colors={[colors.surface2, colors.surface1]}
              style={StyleSheet.absoluteFillObject}
            />
            <View style={styles.heroIconWrap}>
              <MaterialCommunityIcons name="zodiac-virgo" size={28} color={colors.gold} />
            </View>
            <Text style={styles.heroTitle}>Your Birth Chart</Text>
            <Text style={styles.heroSub}>
              Generate a detailed Vedic Kundali with planetary positions, dashas and remedies.
            </Text>
          </View>

          <View style={styles.form}>
            <Input
              testID="kundali-name-input"
              label="Full Name"
              placeholder="As per birth certificate"
              value={name}
              onChangeText={setName}
              leftIcon="person-outline"
            />

            <View style={{ gap: 8 }}>
              <Text style={styles.label}>Gender</Text>
              <View style={styles.genderRow}>
                {GENDERS.map((g) => (
                  <Pressable
                    key={g}
                    style={[styles.genderChip, gender === g && styles.genderChipActive]}
                    onPress={() => setGender(g)}
                    testID={`kundali-gender-${g.toLowerCase()}`}
                  >
                    <Text style={[styles.genderText, gender === g && { color: colors.bg }]}>{g}</Text>
                  </Pressable>
                ))}
              </View>
            </View>

            <Input
              testID="kundali-dob-input"
              label="Date of Birth"
              placeholder="DD / MM / YYYY"
              value={dob}
              onChangeText={setDob}
              leftIcon="calendar-outline"
              keyboardType="number-pad"
            />
            <Input
              testID="kundali-tob-input"
              label="Time of Birth"
              placeholder="HH : MM (24 hour)"
              value={tob}
              onChangeText={setTob}
              leftIcon="time-outline"
              keyboardType="number-pad"
            />
            <Input
              testID="kundali-pob-input"
              label="Place of Birth"
              placeholder="City, State, Country"
              value={pob}
              onChangeText={setPob}
              leftIcon="location-outline"
            />

            <Button
              testID="kundali-submit-button"
              title="Generate Kundali"
              onPress={onSubmit}
              rightIcon={<Ionicons name="sparkles" size={16} color={colors.bg} />}
              style={{ marginTop: 8 }}
            />
          </View>

          {submitted ? (
            <Card highlighted style={{ marginTop: 24 }} testID="kundali-result-card">
              <Text style={styles.eyebrow}>PREVIEW</Text>
              <Text style={styles.cardTitle}>Your Kundali is being cast…</Text>
              <Text style={styles.cardDesc}>
                The full chart with rashi, lagna, nakshatra and dashas will appear here once you
                connect your Astro Mantra account.
              </Text>
              <View style={styles.chartPreview}>
                {[...Array(12)].map((_, i) => (
                  <View key={i} style={styles.chartCell}>
                    <Text style={styles.chartCellText}>{i + 1}</Text>
                  </View>
                ))}
              </View>
            </Card>
          ) : null}
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  scroll: { paddingHorizontal: 24, paddingBottom: 48 },
  hero: {
    overflow: "hidden",
    borderRadius: radii.lg,
    padding: 20,
    borderWidth: 1,
    borderColor: colors.goldBorder,
    marginBottom: 24,
    gap: 8,
  },
  heroIconWrap: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: colors.goldDim,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
  },
  heroTitle: { fontFamily: fonts.heading, fontSize: 22, color: colors.textPrimary },
  heroSub: { fontFamily: fonts.bodyRegular, fontSize: 13, color: colors.textSecondary, lineHeight: 20 },
  form: { gap: 18 },
  label: {
    fontFamily: fonts.bodyBold,
    fontSize: 12,
    letterSpacing: 1.2,
    color: colors.textSecondary,
    textTransform: "uppercase",
  },
  genderRow: { flexDirection: "row", gap: 10 },
  genderChip: {
    flex: 1,
    height: 48,
    borderRadius: radii.md,
    backgroundColor: colors.surface2,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  genderChipActive: { backgroundColor: colors.gold, borderColor: colors.gold },
  genderText: { fontFamily: fonts.bodyBold, fontSize: 13, color: colors.textSecondary },
  eyebrow: { fontFamily: fonts.bodyBold, fontSize: 10, color: colors.gold, letterSpacing: 1.6, marginBottom: 6 },
  cardTitle: { fontFamily: fonts.heading, fontSize: 18, color: colors.textPrimary },
  cardDesc: { fontFamily: fonts.bodyRegular, fontSize: 13, color: colors.textSecondary, marginTop: 6, lineHeight: 20 },
  chartPreview: {
    marginTop: 18,
    flexDirection: "row",
    flexWrap: "wrap",
    aspectRatio: 1,
    gap: 6,
  },
  chartCell: {
    width: "23.5%",
    aspectRatio: 1,
    borderRadius: 8,
    backgroundColor: colors.surface2,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  chartCellText: { fontFamily: fonts.heading, fontSize: 16, color: colors.gold },
});
