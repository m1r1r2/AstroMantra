import { ReactNode } from "react";
import { StyleSheet, View, ViewStyle } from "react-native";

import { colors, radii, spacing } from "@/src/theme";

type Props = {
  children: ReactNode;
  style?: ViewStyle;
  highlighted?: boolean; // gold border
  padding?: keyof typeof spacing | number;
  testID?: string;
};

export function Card({ children, style, highlighted, padding = "lg", testID }: Props) {
  const padValue = typeof padding === "number" ? padding : spacing[padding];
  return (
    <View
      testID={testID}
      style={[
        styles.card,
        { padding: padValue },
        highlighted && { borderColor: colors.goldBorder },
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface1,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: "hidden",
  },
});
