import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

import BottomTabs from "../components/BottomTabs";
import ReportCard from "../components/ReportCard";
import ScreenHeader from "../components/ScreenHeader";
import { reports } from "../data/mockData";
import { colors, radius, spacing } from "../styles/theme";

export default function ReportsScreen({ navigation }) {
  return (
    <SafeAreaView edges={["top"]} style={styles.safeArea}>
      <ScreenHeader title="All Reports" icon="document-text" />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Dispute History</Text>
        <View style={styles.reportList}>
          {reports.map((report) => (
            <ReportCard key={report.id} report={report} />
          ))}
        </View>

        <View style={styles.emptyPanel}>
          <Ionicons name="folder-open-outline" size={36} color={colors.outline} />
          <Text style={styles.emptyTitle}>Viewing historical dispute records</Text>
          <Text style={styles.emptyText}>
            New submissions from the missing mark form will appear here.
          </Text>
        </View>
      </ScrollView>
      <BottomTabs activeRoute="Reports" navigation={navigation} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: colors.background,
    flex: 1
  },
  content: {
    gap: spacing.lg,
    padding: spacing.lg,
    paddingBottom: spacing.xl
  },
  title: {
    color: colors.primary,
    fontSize: 28,
    fontWeight: "900"
  },
  reportList: {
    gap: spacing.md
  },
  emptyPanel: {
    alignItems: "center",
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: radius.lg,
    borderStyle: "dashed",
    borderWidth: 1,
    gap: spacing.sm,
    padding: spacing.xl
  },
  emptyTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: "800",
    textAlign: "center"
  },
  emptyText: {
    color: colors.mutedText,
    fontSize: 13,
    lineHeight: 20,
    textAlign: "center"
  }
});
