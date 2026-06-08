import { StyleSheet, Text, View } from "react-native";

import type { Zodiac } from "@/src/data/zodiac";
import { colors, fonts, radii } from "@/src/theme";

export function ZodiacBadge({ sign, size = 48 }: { sign: Zodiac; size?: number }) {
  return (
    <View style={[styles.wrap, { width: size, height: size, borderRadius: size / 2 }]}>
      <Text style={[styles.glyph, { fontSize: size * 0.5 }]}>{sign.symbol}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    backgroundColor: colors.surface2,
    borderWidth: 1,
    borderColor: colors.goldBorder,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radii.pill,
  },
  glyph: {
    color: colors.gold,
    fontFamily: fonts.heading,
  },
});
