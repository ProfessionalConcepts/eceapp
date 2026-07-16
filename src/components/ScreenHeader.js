import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, spacing } from "../styles/theme";

export default function ScreenHeader({ title, icon = "school", onBack, rightIcon, onRightPress }) {
  return (
    <View style={styles.header}>
      <View style={styles.left}>
        {onBack ? (
          <Pressable accessibilityRole="button" onPress={onBack} style={styles.iconButton}>
            <Ionicons name="arrow-back" size={24} color={colors.mutedText} />
          </Pressable>
        ) : (
          <Ionicons name={icon} size={24} color={colors.primary} />
        )}
        <Text numberOfLines={1} style={styles.title}>
          {title}
        </Text>
      </View>
      {rightIcon ? (
        <Pressable accessibilityRole="button" onPress={onRightPress} style={styles.iconButton}>
          <Ionicons name={rightIcon} size={22} color={colors.mutedText} />
        </Pressable>
      ) : (
        <View style={styles.placeholder} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: "center",
    backgroundColor: colors.surface,
    borderBottomColor: colors.border,
    borderBottomWidth: StyleSheet.hairlineWidth,
    flexDirection: "row",
    justifyContent: "space-between",
    minHeight: 60,
    paddingHorizontal: spacing.lg
  },
  left: {
    alignItems: "center",
    flex: 1,
    flexDirection: "row",
    gap: spacing.sm
  },
  title: {
    color: colors.primary,
    flex: 1,
    fontSize: 20,
    fontWeight: "800"
  },
  iconButton: {
    alignItems: "center",
    borderRadius: 24,
    height: 44,
    justifyContent: "center",
    width: 44
  },
  placeholder: {
    width: 44
  }
});
