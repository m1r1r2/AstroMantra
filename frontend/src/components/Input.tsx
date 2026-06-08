import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { StyleSheet, Text, TextInput, TextInputProps, View, ViewStyle } from "react-native";

import { colors, fonts, radii } from "@/src/theme";

type Props = TextInputProps & {
  label?: string;
  leftIcon?: keyof typeof Ionicons.glyphMap;
  rightIcon?: keyof typeof Ionicons.glyphMap;
  onPressRight?: () => void;
  containerStyle?: ViewStyle;
  errorText?: string;
};

export function Input({
  label,
  leftIcon,
  rightIcon,
  onPressRight,
  containerStyle,
  errorText,
  style,
  ...rest
}: Props) {
  const [focused, setFocused] = useState(false);
  return (
    <View style={[styles.wrap, containerStyle]}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <View
        style={[
          styles.field,
          focused && { borderColor: colors.gold },
          !!errorText && { borderColor: colors.error },
        ]}
      >
        {leftIcon ? (
          <Ionicons name={leftIcon} size={18} color={colors.textSecondary} style={{ marginRight: 10 }} />
        ) : null}
        <TextInput
          {...rest}
          onFocus={(e) => {
            setFocused(true);
            rest.onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            rest.onBlur?.(e);
          }}
          placeholderTextColor={colors.textMuted}
          style={[styles.input, style]}
        />
        {rightIcon ? (
          <Ionicons
            name={rightIcon}
            size={18}
            color={colors.gold}
            onPress={onPressRight}
            style={{ marginLeft: 10 }}
          />
        ) : null}
      </View>
      {errorText ? <Text style={styles.error}>{errorText}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 8 },
  label: {
    fontFamily: fonts.bodyBold,
    fontSize: 12,
    letterSpacing: 1.2,
    color: colors.textSecondary,
    textTransform: "uppercase",
  },
  field: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.surface2,
    borderRadius: radii.md,
    paddingHorizontal: 16,
    height: 52,
    borderWidth: 1,
    borderColor: colors.border,
  },
  input: {
    flex: 1,
    color: colors.textPrimary,
    fontFamily: fonts.bodyRegular,
    fontSize: 15,
    padding: 0,
  },
  error: {
    color: colors.error,
    fontFamily: fonts.bodyRegular,
    fontSize: 12,
  },
});
