import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableWithoutFeedback,
  Keyboard,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Button } from "@/src/components/Button";
import { colors, fonts, radii } from "@/src/theme";

export default function Login() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [phone, setPhone] = useState("");
  const [country] = useState("+91");

  const submit = () => {
    Keyboard.dismiss();
    router.replace("/home");
  };

  return (
    <View style={styles.container}>
      <Image
        source={{ uri: "https://images.pexels.com/photos/27977090/pexels-photo-27977090.jpeg?w=900" }}
        style={StyleSheet.absoluteFillObject}
        contentFit="cover"
      />
      <LinearGradient
        colors={["rgba(10,5,18,0.4)", "rgba(10,5,18,0.9)", colors.bg]}
        locations={[0, 0.4, 1]}
        style={StyleSheet.absoluteFillObject}
      />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={{ flex: 1 }}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
          <View style={{ flex: 1 }}>
            <View style={[styles.top, { paddingTop: insets.top + 60 }]}>
              <View style={styles.logoWrap}>
                <MaterialCommunityIcons name="star-four-points" size={28} color={colors.gold} />
              </View>
              <Text style={styles.brand}>Astro Mantra</Text>
              <Text style={styles.tag}>Step into the cosmos</Text>
            </View>

            <View style={[styles.sheet, { paddingBottom: insets.bottom + 24 }]}>
              <View style={styles.handle} />
              <Text style={styles.title}>Enter your number</Text>
              <Text style={styles.subtitle}>
                We&apos;ll send a one-time code to verify your identity.
              </Text>

              <View style={styles.phoneRow}>
                <View style={styles.codeBox}>
                  <Text style={styles.code}>🇮🇳 {country}</Text>
                </View>
                <View style={styles.input}>
                  <TextInput
                    testID="login-phone-input"
                    value={phone}
                    onChangeText={(v) => setPhone(v.replace(/[^0-9]/g, "").slice(0, 10))}
                    placeholder="98xxx xxxxx"
                    placeholderTextColor={colors.textMuted}
                    keyboardType="number-pad"
                    style={styles.inputText}
                    maxLength={10}
                  />
                </View>
              </View>

              <Button
                testID="login-submit-button"
                title="Send OTP"
                onPress={submit}
                disabled={phone.length < 10}
                style={{ marginTop: 24 }}
                rightIcon={<Ionicons name="arrow-forward" size={16} color={colors.bg} />}
              />

              <View style={styles.divider}>
                <View style={styles.line} />
                <Text style={styles.or}>or continue with</Text>
                <View style={styles.line} />
              </View>

              <View style={styles.socials}>
                {(["logo-google", "logo-apple", "logo-facebook"] as const).map((name) => (
                  <Pressable key={name} style={styles.social} testID={`login-${name}`}>
                    <Ionicons name={name} size={20} color={colors.textPrimary} />
                  </Pressable>
                ))}
              </View>

              <Text style={styles.legal}>
                By continuing you agree to our{" "}
                <Text style={styles.legalLink}>Terms</Text> &{" "}
                <Text style={styles.legalLink}>Privacy Policy</Text>.
              </Text>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  top: { alignItems: "center", paddingHorizontal: 24 },
  logoWrap: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.surface1,
    borderWidth: 1,
    borderColor: colors.goldBorder,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },
  brand: { fontFamily: fonts.heading, color: colors.textPrimary, fontSize: 32 },
  tag: { fontFamily: fonts.bodyRegular, color: colors.textSecondary, marginTop: 4 },
  sheet: {
    marginTop: "auto",
    backgroundColor: colors.surface1,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    padding: 24,
    gap: 14,
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: colors.border,
  },
  handle: { width: 40, height: 4, borderRadius: 2, backgroundColor: colors.surface3, alignSelf: "center", marginBottom: 6 },
  title: { fontFamily: fonts.heading, fontSize: 24, color: colors.textPrimary, textAlign: "center" },
  subtitle: { fontFamily: fonts.bodyRegular, fontSize: 13, color: colors.textSecondary, textAlign: "center", marginBottom: 6 },
  phoneRow: { flexDirection: "row", gap: 10 },
  codeBox: {
    height: 52,
    paddingHorizontal: 14,
    borderRadius: radii.md,
    backgroundColor: colors.surface2,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  code: { color: colors.textPrimary, fontFamily: fonts.bodyBold, fontSize: 14 },
  input: {
    flex: 1,
    height: 52,
    borderRadius: radii.md,
    backgroundColor: colors.surface2,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 16,
    justifyContent: "center",
  },
  inputText: { color: colors.textPrimary, fontFamily: fonts.bodyRegular, fontSize: 16 },
  divider: { flexDirection: "row", alignItems: "center", gap: 12, marginTop: 22 },
  line: { flex: 1, height: 1, backgroundColor: colors.border },
  or: { color: colors.textSecondary, fontFamily: fonts.bodyRegular, fontSize: 12 },
  socials: { flexDirection: "row", justifyContent: "center", gap: 14, marginTop: 14 },
  social: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: colors.surface2,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  legal: { color: colors.textSecondary, fontFamily: fonts.bodyRegular, fontSize: 11, textAlign: "center", marginTop: 16, lineHeight: 16 },
  legalLink: { color: colors.gold },
});
