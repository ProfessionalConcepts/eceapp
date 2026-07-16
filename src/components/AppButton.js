import React from "react";
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, radius, spacing } from "../styles/theme";

export default function AppButton({
  title,
  onPress,
  icon,
  variant = "primary",
  loading = false,
  style
}) {
  const isPrimary = variant === "primary";
  const isDanger = variant === "danger";

  return (
    <Pressable
      accessibilityRole="button"
      disabled={loading}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        isPrimary && styles.primary,
        variant === "outline" && styles.outline,
        isDanger && styles.danger,
        pressed && styles.pressed,
        style
      ]}
    >
      {loading ? (
        <ActivityIndicator color={isPrimary ? colors.onPrimary : colors.primary} />
      ) : (
        <View style={styles.content}>
          {icon ? (
            <Ionicons
              name={icon}
              size={18}
              color={isPrimary ? colors.onPrimary : isDanger ? colors.danger : colors.primary}
            />
          ) : null}
          <Text
            style={[
              styles.label,
              isPrimary && styles.primaryLabel,
              isDanger && styles.dangerLabel
            ]}
          >
            {title}
          </Text>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 48,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: spacing.lg
  },
  primary: {
    backgroundColor: colors.primary
  },
  outline: {
    backgroundColor: "transparent"
  },
  danger: {
    backgroundColor: colors.dangerSoft,
    borderColor: colors.danger
  },
  pressed: {
    opacity: 0.78,
    transform: [{ scale: 0.99 }]
  },
  content: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing.sm,
    justifyContent: "center"
  },
  label: {
    color: colors.primary,
    fontSize: 15,
    fontWeight: "700"
  },
  primaryLabel: {
    color: colors.onPrimary
  },
  dangerLabel: {
    color: colors.danger
  }
});
