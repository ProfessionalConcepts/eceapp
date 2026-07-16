import React, { useState } from "react";
import { Alert, Pressable, ScrollView, StyleSheet, Switch, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

import AppButton from "../components/AppButton";
import BottomTabs from "../components/BottomTabs";
import ScreenHeader from "../components/ScreenHeader";
import { student } from "../data/mockData";
import { colors, radius, shadow, spacing } from "../styles/theme";

export default function SettingsScreen({ navigation }) {
  const [emailNotif, setEmailNotif] = useState(true);
  const [pushNotif, setPushNotif] = useState(false);

  const confirmLogout = () => {
    Alert.alert("Log out", "End this ExamCare session?", [
      { text: "Cancel", style: "cancel" },
      { text: "Log out", style: "destructive", onPress: () => navigation.replace("Login") }
    ]);
  };

  return (
    <SafeAreaView edges={["top"]} style={styles.safeArea}>
      <ScreenHeader title="Account Settings" onBack={() => navigation.navigate("Dashboard")} />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>AM</Text>
            <View style={styles.editBadge}>
              <Ionicons name="pencil" size={14} color={colors.primary} />
            </View>
          </View>
          <Text style={styles.name}>{student.name}</Text>
          <View style={styles.registrationBadge}>
            <Text style={styles.registrationText}>{student.registrationNumber}</Text>
          </View>
        </View>

        <SettingsGroup title="Notifications">
          <SettingsSwitch
            icon="mail-outline"
            label="Email Notifications"
            onValueChange={setEmailNotif}
            subtitle="Report status updates"
            value={emailNotif}
          />
          <SettingsSwitch
            icon="notifications-outline"
            label="Push Notifications"
            onValueChange={setPushNotif}
            subtitle="Instant alerts"
            value={pushNotif}
          />
        </SettingsGroup>

        <SettingsGroup title="Security">
          <Pressable style={styles.settingsRow}>
            <View style={styles.settingsInfo}>
              <Ionicons name="lock-closed-outline" size={22} color={colors.outline} />
              <Text style={styles.settingsLabel}>Change Password</Text>
            </View>
            <Ionicons name="chevron-forward" size={21} color={colors.outline} />
          </Pressable>
        </SettingsGroup>

        <AppButton icon="log-out-outline" title="Log Out" variant="danger" onPress={confirmLogout} />
      </ScrollView>
      <BottomTabs activeRoute="Settings" navigation={navigation} />
    </SafeAreaView>
  );
}

function SettingsGroup({ children, title }) {
  return (
    <View style={styles.group}>
      <Text style={styles.groupTitle}>{title}</Text>
      <View style={styles.groupCard}>{children}</View>
    </View>
  );
}

function SettingsSwitch({ icon, label, onValueChange, subtitle, value }) {
  return (
    <View style={styles.settingsRow}>
      <View style={styles.settingsInfo}>
        <Ionicons name={icon} size={22} color={colors.outline} />
        <View style={styles.settingsText}>
          <Text style={styles.settingsLabel}>{label}</Text>
          <Text style={styles.settingsSubtitle}>{subtitle}</Text>
        </View>
      </View>
      <Switch
        ios_backgroundColor={colors.surfaceRaised}
        onValueChange={onValueChange}
        thumbColor={value ? colors.primary : colors.surface}
        trackColor={{ false: colors.surfaceRaised, true: colors.primarySoft }}
        value={value}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: colors.background,
    flex: 1
  },
  content: {
    gap: spacing.xl,
    padding: spacing.lg,
    paddingBottom: spacing.xl
  },
  profileCard: {
    alignItems: "center",
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: radius.lg,
    borderWidth: 1,
    padding: spacing.xl,
    ...shadow
  },
  avatar: {
    alignItems: "center",
    backgroundColor: colors.primarySoft,
    borderColor: colors.primary,
    borderRadius: radius.pill,
    borderWidth: 2,
    height: 94,
    justifyContent: "center",
    marginBottom: spacing.md,
    width: 94
  },
  avatarText: {
    color: colors.primary,
    fontSize: 28,
    fontWeight: "900"
  },
  editBadge: {
    alignItems: "center",
    backgroundColor: colors.secondary,
    borderColor: colors.surface,
    borderRadius: radius.pill,
    borderWidth: 2,
    bottom: 0,
    height: 28,
    justifyContent: "center",
    position: "absolute",
    right: 0,
    width: 28
  },
  name: {
    color: colors.text,
    fontSize: 24,
    fontWeight: "900",
    marginBottom: spacing.sm
  },
  registrationBadge: {
    backgroundColor: colors.surfaceMuted,
    borderColor: colors.border,
    borderRadius: radius.pill,
    borderWidth: 1,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs
  },
  registrationText: {
    color: colors.mutedText,
    fontSize: 12,
    fontWeight: "800"
  },
  group: {
    gap: spacing.sm
  },
  groupTitle: {
    color: colors.outline,
    fontSize: 12,
    fontWeight: "900",
    letterSpacing: 0.7,
    textTransform: "uppercase"
  },
  groupCard: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: radius.lg,
    borderWidth: 1,
    overflow: "hidden"
  },
  settingsRow: {
    alignItems: "center",
    borderBottomColor: colors.border,
    borderBottomWidth: StyleSheet.hairlineWidth,
    flexDirection: "row",
    justifyContent: "space-between",
    minHeight: 68,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md
  },
  settingsInfo: {
    alignItems: "center",
    flex: 1,
    flexDirection: "row",
    gap: spacing.md
  },
  settingsText: {
    flex: 1
  },
  settingsLabel: {
    color: colors.text,
    fontSize: 15,
    fontWeight: "800"
  },
  settingsSubtitle: {
    color: colors.mutedText,
    fontSize: 12,
    marginTop: 2
  }
});
