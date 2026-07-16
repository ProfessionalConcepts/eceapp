import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, radius, spacing } from "../styles/theme";

const tabs = [
  { label: "Dashboard", route: "Dashboard", icon: "grid" },
  { label: "Reports", route: "Reports", icon: "document-text" },
  { label: "Settings", route: "Settings", icon: "settings" }
];

export default function BottomTabs({ activeRoute, navigation }) {
  return (
    <View style={styles.container}>
      {tabs.map((tab) => {
        const active = tab.route === activeRoute;
        return (
          <Pressable
            accessibilityRole="tab"
            key={tab.route}
            onPress={() => navigation.navigate(tab.route)}
            style={[styles.tab, active && styles.activeTab]}
          >
            <Ionicons
              name={active ? tab.icon : `${tab.icon}-outline`}
              size={21}
              color={active ? colors.secondaryText : colors.mutedText}
            />
            <Text style={[styles.label, active && styles.activeLabel]}>{tab.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    borderTopColor: colors.border,
    borderTopWidth: StyleSheet.hairlineWidth,
    flexDirection: "row",
    gap: spacing.sm,
    paddingBottom: spacing.md,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm
  },
  tab: {
    alignItems: "center",
    borderRadius: radius.pill,
    flex: 1,
    gap: 3,
    minHeight: 54,
    justifyContent: "center"
  },
  activeTab: {
    backgroundColor: colors.secondary
  },
  label: {
    color: colors.mutedText,
    fontSize: 11,
    fontWeight: "700"
  },
  activeLabel: {
    color: colors.secondaryText
  }
});
