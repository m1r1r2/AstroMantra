import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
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

type Person = { name: string; dob: string; tob: string; pob: string };
const EMPTY: Person = { name: "", dob: "", tob: "", pob: "" };

export default function MatchMaking() {
  const [boy, setBoy] = useState<Person>(EMPTY);
  const [girl, setGirl] = useState<Person>(EMPTY);
  const [score, setScore] = useState<number | null>(null);

  const onSubmit = () => {
    setScore(28);
  };

  return (
    <View style={styles.container}>
      <ScreenHeader title="Match Making" />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.hero}>
            <View style={styles.heartWrap}>
              <Ionicons name="heart" size={26} color={colors.gold} />
            </View>
            <Text style={styles.heroTitle}>Ashtakoot Compatibility</Text>
            <Text style={styles.heroSub}>
              Match 36 gunas based on Vedic principles to understand harmony, longevity and shared destiny.
            </Text>
          </View>

          <PersonForm
            title="Groom Details"
            icon="male-outline"
            testIDPrefix="match-boy"
            value={boy}
            onChange={setBoy}
          />

          <View style={styles.linkDivider}>
            <View style={styles.linkLine} />
            <View style={styles.linkOrb}>
              <MaterialCommunityIcons name="infinity" size={18} color={colors.gold} />
            </View>
            <View style={styles.linkLine} />
          </View>

          <PersonForm
            title="Bride Details"
            icon="female-outline"
            testIDPrefix="match-girl"
            value={girl}
            onChange={setGirl}
          />

          <Button
            testID="match-submit-button"
            title="Check Compatibility"
            onPress={onSubmit}
            style={{ marginTop: 28 }}
            rightIcon={<Ionicons name="heart" size={16} color={colors.bg} />}
          />

          {score !== null ? (
            <Card highlighted style={{ marginTop: 24 }} testID="match-result-card">
              <Text style={styles.eyebrow}>RESULT PREVIEW</Text>
              <Text style={styles.scoreTitle}>{score} / 36 Gunas Matched</Text>
              <Text style={styles.scoreSub}>
                A strong, harmonious union is indicated. Detailed Ashtakoot breakdown and remedies for any
                mismatched gunas will appear here once kundalis are generated.
              </Text>
              <View style={styles.scoreBars}>
                {[
                  { l: "Varna", v: 1, max: 1 },
                  { l: "Vashya", v: 2, max: 2 },
                  { l: "Tara", v: 3, max: 3 },
                  { l: "Yoni", v: 3, max: 4 },
                  { l: "Maitri", v: 5, max: 5 },
                  { l: "Gana", v: 4, max: 6 },
                  { l: "Bhakoot", v: 6, max: 7 },
                  { l: "Nadi", v: 4, max: 8 },
                ].map((b) => (
                  <View key={b.l} style={styles.barRow}>
                    <Text style={styles.barLabel}>{b.l}</Text>
                    <View style={styles.barTrack}>
                      <View
                        style={[styles.barFill, { width: `${(b.v / b.max) * 100}%` }]}
                      />
                    </View>
                    <Text style={styles.barValue}>{b.v}/{b.max}</Text>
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

function PersonForm({
  title,
  icon,
  testIDPrefix,
  value,
  onChange,
}: {
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
  testIDPrefix: string;
  value: Person;
  onChange: (v: Person) => void;
}) {
  return (
    <View style={styles.personCard}>
      <View style={styles.personHead}>
        <View style={styles.personIcon}>
          <Ionicons name={icon} size={18} color={colors.gold} />
        </View>
        <Text style={styles.personTitle}>{title}</Text>
      </View>
      <Input
        testID={`${testIDPrefix}-name-input`}
        label="Full Name"
        placeholder="Enter name"
        value={value.name}
        onChangeText={(v) => onChange({ ...value, name: v })}
      />
      <Input
        testID={`${testIDPrefix}-dob-input`}
        label="Date of Birth"
        placeholder="DD / MM / YYYY"
        keyboardType="number-pad"
        value={value.dob}
        onChangeText={(v) => onChange({ ...value, dob: v })}
        leftIcon="calendar-outline"
      />
      <Input
        testID={`${testIDPrefix}-tob-input`}
        label="Time of Birth"
        placeholder="HH : MM"
        keyboardType="number-pad"
        value={value.tob}
        onChangeText={(v) => onChange({ ...value, tob: v })}
        leftIcon="time-outline"
      />
      <Input
        testID={`${testIDPrefix}-pob-input`}
        label="Place of Birth"
        placeholder="City, State, Country"
        value={value.pob}
        onChangeText={(v) => onChange({ ...value, pob: v })}
        leftIcon="location-outline"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  scroll: { paddingHorizontal: 24, paddingBottom: 48 },
  hero: {
    padding: 20,
    borderRadius: radii.lg,
    backgroundColor: colors.surface1,
    borderWidth: 1,
    borderColor: colors.goldBorder,
    marginBottom: 24,
    gap: 8,
  },
  heartWrap: {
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
  personCard: {
    padding: 18,
    borderRadius: radii.lg,
    backgroundColor: colors.surface1,
    borderWidth: 1,
    borderColor: colors.border,
    gap: 14,
  },
  personHead: { flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 4 },
  personIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.goldDim,
    alignItems: "center",
    justifyContent: "center",
  },
  personTitle: { fontFamily: fonts.heading, fontSize: 16, color: colors.gold },
  linkDivider: { flexDirection: "row", alignItems: "center", marginVertical: 14, gap: 12 },
  linkLine: { flex: 1, height: 1, backgroundColor: colors.goldBorder },
  linkOrb: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.surface1,
    borderWidth: 1,
    borderColor: colors.goldBorder,
    alignItems: "center",
    justifyContent: "center",
  },
  eyebrow: { fontFamily: fonts.bodyBold, fontSize: 10, color: colors.gold, letterSpacing: 1.6, marginBottom: 6 },
  scoreTitle: { fontFamily: fonts.heading, fontSize: 22, color: colors.textPrimary },
  scoreSub: { fontFamily: fonts.bodyRegular, fontSize: 13, color: colors.textSecondary, marginTop: 6, lineHeight: 20 },
  scoreBars: { marginTop: 16, gap: 10 },
  barRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  barLabel: { width: 64, fontFamily: fonts.bodyBold, fontSize: 12, color: colors.textSecondary },
  barTrack: { flex: 1, height: 6, borderRadius: 3, backgroundColor: colors.surface2, overflow: "hidden" },
  barFill: { height: "100%", backgroundColor: colors.gold, borderRadius: 3 },
  barValue: { width: 40, textAlign: "right", fontFamily: fonts.bodyBold, fontSize: 11, color: colors.gold },
});
