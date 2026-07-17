import React, { useEffect, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

import BottomTabs from "../components/BottomTabs";
import ReportCard from "../components/ReportCard";
import ScreenHeader from "../components/ScreenHeader";
import { fetchReportsForUser } from "../lib/api";
import { useAuth } from "../context/AuthContext";
import { colors, radius, shadow, spacing } from "../styles/theme";

export default function DashboardScreen({ navigation }) {
  const { user } = useAuth();
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function loadReports() {
      if (!user) {
        setReports([]);
        setLoading(false);
        return;
      }

      try {
        const loaded = await fetchReportsForUser(user);
        if (isMounted) {
          setReports(loaded);
        }
      } catch (error) {
        console.warn("Unable to load reports", error);
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadReports();
    return () => {
      isMounted = false;
    };
  }, [user]);

  const recentReports = reports.slice(0, 3);
  const openReports = reports.filter((item) => item.status !== "Resolved").length;
  const resolvedReports = reports.filter((item) => item.status === "Resolved").length;

  return (
    <SafeAreaView edges={["top"]} style={styles.safeArea}>
      <ScreenHeader title="ECE ExamCare" rightIcon="notifications-outline" />
      <View style={styles.root}>
        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.welcome}>
            <Text style={styles.title}>Welcome, {user?.name ?? "Student"}</Text>
            <View style={styles.registrationBadge}>
              <Ionicons name="id-card-outline" size={16} color={colors.outline} />
              <Text style={styles.registrationText}>{user?.registration_number ?? "Unknown"}</Text>
            </View>
          </View>

          <View style={styles.summaryRow}>
            <SummaryCard label="Open" value={String(openReports)} tone="warning" />
            <SummaryCard label="Resolved" value={String(resolvedReports)} tone="success" />
            <SummaryCard label="Reports" value={String(reports.length)} tone="primary" />
          </View>

          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Missing Mark Reports</Text>
            <Pressable onPress={() => navigation.navigate("Reports")} style={styles.viewAll}>
              <Text style={styles.viewAllText}>View all</Text>
              <Ionicons name="arrow-forward" size={16} color={colors.primary} />
            </Pressable>
          </View>

          <View style={styles.reportList}>
            {loading ? (
              <Text style={styles.endText}>Loading reports...</Text>
            ) : recentReports.length > 0 ? (
              recentReports.map((report) => <ReportCard key={report.id} report={report} />)
            ) : (
              <Text style={styles.endText}>No reports found yet.</Text>
            )}
          </View>
        </ScrollView>

        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.navigate("ReportMissing")}
          style={({ pressed }) => [styles.fab, pressed && styles.fabPressed]}
        >
          <Ionicons name="add" size={30} color={colors.secondary} />
        </Pressable>
      </View>
      <BottomTabs activeRoute="Dashboard" navigation={navigation} />
    </SafeAreaView>
  );
}

function SummaryCard({ label, value, tone }) {
  const palette = {
    primary: [colors.primarySoft, colors.primary],
    success: [colors.successSoft, colors.success],
    warning: [colors.warningSoft, colors.warning]
  }[tone];

  return (
    <View style={styles.summaryCard}>
      <Text style={[styles.summaryValue, { color: palette[1] }]}>{value}</Text>
      <Text style={styles.summaryLabel}>{label}</Text>
      <View style={[styles.summaryDot, { backgroundColor: palette[0] }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: colors.background,
    flex: 1
  },
  root: {
    flex: 1
  },
  content: {
    padding: spacing.lg,
    paddingBottom: 104
  },
  welcome: {
    gap: spacing.sm,
    marginBottom: spacing.xl
  },
  title: {
    color: colors.primary,
    fontSize: 28,
    fontWeight: "900"
  },
  registrationBadge: {
    alignItems: "center",
    alignSelf: "flex-start",
    backgroundColor: colors.surfaceMuted,
    borderRadius: radius.sm,
    flexDirection: "row",
    gap: spacing.xs,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs
  },
  registrationText: {
    color: colors.mutedText,
    fontSize: 12,
    fontWeight: "800"
  },
  summaryRow: {
    flexDirection: "row",
    gap: spacing.md,
    marginBottom: spacing.xl
  },
  summaryCard: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: radius.lg,
    borderWidth: 1,
    flex: 1,
    minHeight: 88,
    overflow: "hidden",
    padding: spacing.md,
    ...shadow
  },
  summaryValue: {
    fontSize: 26,
    fontWeight: "900"
  },
  summaryLabel: {
    color: colors.mutedText,
    fontSize: 12,
    fontWeight: "700"
  },
  summaryDot: {
    borderRadius: 28,
    height: 56,
    position: "absolute",
    right: -18,
    top: -18,
    width: 56
  },
  sectionHeader: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: spacing.md
  },
  sectionTitle: {
    color: colors.text,
    flex: 1,
    fontSize: 19,
    fontWeight: "900"
  },
  viewAll: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing.xs,
    minHeight: 40
  },
  viewAllText: {
    color: colors.primary,
    fontSize: 13,
    fontWeight: "800"
  },
  reportList: {
    gap: spacing.md
  },
  endText: {
    color: colors.mutedText,
    fontSize: 13,
    marginTop: spacing.sm,
    textAlign: "center"
  },
  fab: {
    alignItems: "center",
    backgroundColor: colors.primary,
    borderRadius: radius.lg,
    bottom: spacing.lg,
    height: 58,
    justifyContent: "center",
    position: "absolute",
    right: spacing.lg,
    width: 58,
    ...shadow
  },
  fabPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.96 }]
  }
});
