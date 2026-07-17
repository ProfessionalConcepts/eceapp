import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, radius, shadow, spacing } from "../styles/theme";

const toneMap = {
  warning: {
    icon: "alert-circle",
    iconBackground: colors.dangerSoft,
    iconColor: colors.danger,
    badgeBackground: colors.warningSoft,
    badgeColor: colors.warning
  },
  success: {
    icon: "checkmark-circle",
    iconBackground: colors.successSoft,
    iconColor: colors.success,
    badgeBackground: colors.successSoft,
    badgeColor: colors.success
  }
};

export default function ReportCard({ report, actionLabel, onAction }) {
  const tone = toneMap[report.tone] || toneMap.warning;
  const reportTitle = report.unit || report.code || "Untitled report";
  const reportCode = report.code || report.unit || "";
  const reportDate = report.date || report.exam_date || "";

  return (
    <View style={styles.card}>
      <View style={[styles.iconBox, { backgroundColor: tone.iconBackground }]}> 
        <Ionicons name={tone.icon} size={24} color={tone.iconColor} />
      </View>
      <View style={styles.body}>
        <View style={styles.titleRow}>
          <View style={styles.titleColumn}>
            <Text style={styles.unit}>{reportTitle}</Text>
            <Text style={styles.code}>{reportCode}</Text>
          </View>
          <View style={[styles.badge, { backgroundColor: tone.badgeBackground }]}> 
            <Text style={[styles.badgeText, { color: tone.badgeColor }]}>{report.status}</Text>
          </View>
        </View>
        <View style={styles.metaRow}>
          <Ionicons name="calendar-outline" size={15} color={colors.outline} />
          <Text style={styles.meta}>{reportDate}</Text>
        </View>
        <View style={styles.metaRow}>
          <Ionicons name="person-outline" size={15} color={colors.outline} />
          <Text style={styles.meta}>{report.lecturer}</Text>
        </View>
        {actionLabel ? (
          <Pressable onPress={onAction} style={styles.actionButton}>
            <Text style={styles.actionText}>{actionLabel}</Text>
          </Pressable>
        ) : null}
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: radius.lg,
    borderWidth: 1,
    flexDirection: "row",
    gap: spacing.md,
    padding: spacing.lg,
    ...shadow
  },
  iconBox: {
    alignItems: "center",
    borderRadius: radius.md,
    height: 48,
    justifyContent: "center",
    width: 48
  },
  body: {
    flex: 1,
    gap: spacing.sm
  },
  titleRow: {
    alignItems: "flex-start",
    flexDirection: "row",
    gap: spacing.sm,
    justifyContent: "space-between"
  },
  titleColumn: {
    flex: 1,
    gap: 3
  },
  unit: {
    color: colors.text,
    fontSize: 17,
    fontWeight: "800"
  },
  code: {
    alignSelf: "flex-start",
    backgroundColor: colors.surfaceMuted,
    borderRadius: radius.sm,
    color: colors.mutedText,
    fontSize: 11,
    fontWeight: "800",
    overflow: "hidden",
    paddingHorizontal: spacing.sm,
    paddingVertical: 3
  },
  badge: {
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: 5
  },
  badgeText: {
    fontSize: 11,
    fontWeight: "800"
  },
  metaRow: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing.xs
  },
  meta: {
    color: colors.mutedText,
    fontSize: 13
  }
});
