import React, { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

import AppButton from "../components/AppButton";
import FormInput from "../components/FormInput";
import ScreenHeader from "../components/ScreenHeader";
import { lecturers, units } from "../data/mockData";
import { submitReport as submitReportApi } from "../lib/api";
import { useAuth } from "../context/AuthContext";
import { colors, radius, shadow, spacing } from "../styles/theme";

export default function ReportMissingScreen({ navigation }) {
  const { user } = useAuth();
  const [selectedUnit, setSelectedUnit] = useState(units[0]);
  const [selectedLecturer, setSelectedLecturer] = useState(lecturers[0]);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [academicReason, setAcademicReason] = useState("");
  const [examDate, setExamDate] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmitReport = async () => {
    if (!user) {
      Alert.alert("Not signed in", "Please sign in to submit a missing mark report.");
      return;
    }

    if (!selectedUnit || !selectedLecturer || !phoneNumber || !academicReason || !description) {
      Alert.alert("Incomplete form", "Please fill in all required fields before submitting.");
      return;
    }

    setLoading(true);
    try {
      await submitReportApi({
        student_name: user.name,
        registration_number: user.registration_number,
        phone_number: phoneNumber,
        academic_reason: academicReason,
        unit: selectedUnit,
        lecturer: selectedLecturer,
        exam_date: examDate,
        description
      });
      Alert.alert("Report submitted", "Your missing mark report has been routed for review.", [
        { text: "Done", onPress: () => navigation.replace("Dashboard") }
      ]);
    } catch (error) {
      Alert.alert("Submission failed", error.message || "Unable to submit your report.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView edges={["top"]} style={styles.safeArea}>
      <ScreenHeader title="Report Missing Mark" onBack={() => navigation.goBack()} />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.keyboard}
      >
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <View style={styles.card}>
            <Text style={styles.intro}>
              Please provide detailed information regarding the missing academic record. This form
              will be securely routed to the relevant faculty for review.
            </Text>

            <FormSection title="1. Student Details">
              <FormInput label="Full Name" readOnly value={user?.name ?? ""} />
              <FormInput
                label="Registration Number"
                readOnly
                value={user?.registration_number ?? ""}
              />
              <FormInput
                icon="call-outline"
                label="Phone Number"
                keyboardType="phone-pad"
                onChangeText={setPhoneNumber}
                placeholder="e.g., +254 700 000 000"
                value={phoneNumber}
              />
              <FormInput
                icon="reader-outline"
                label="Academic Reason"
                onChangeText={setAcademicReason}
                placeholder="Missing coursework, wrong mark, etc."
                value={academicReason}
              />
            </FormSection>

            <FormSection title="2. Academic Context">
              <Text style={styles.label}>Unit</Text>
              <FormInput
                label="Selected unit"
                onChangeText={(value) => {
                  setSelectedUnit(value);
                }}
                placeholder="Type a unit or choose below"
                value={selectedUnit}
              />
              <View style={styles.optionGroup}>
                {units.map((unit) => (
                  <OptionPill
                    key={unit}
                    active={unit === selectedUnit}
                    label={unit}
                    onPress={() => setSelectedUnit(unit)}
                  />
                ))}
              </View>

              <Text style={styles.label}>Lecturer</Text>
              <FormInput
                label="Selected lecturer"
                onChangeText={(value) => {
                  setSelectedLecturer(value);
                }}
                placeholder="Type a lecturer or choose below"
                value={selectedLecturer}
              />
              <View style={styles.optionGroup}>
                {lecturers.map((lecturer) => (
                  <OptionPill
                    key={lecturer}
                    active={lecturer === selectedLecturer}
                    label={lecturer}
                    onPress={() => setSelectedLecturer(lecturer)}
                  />
                ))}
              </View>

              <FormInput
                icon="calendar-outline"
                label="Exam Date"
                onChangeText={setExamDate}
                placeholder="YYYY-MM-DD"
                value={examDate}
              />
            </FormSection>

            <FormSection title="3. Incident Details">
              <FormInput
                label="Issue Description"
                multiline
                onChangeText={setDescription}
                placeholder="Please provide specific details..."
                value={description}
              />
              <Text style={styles.wordLimit}>Max 500 words.</Text>
            </FormSection>

            <View style={styles.actions}>
              <AppButton
                style={styles.actionButton}
                title="Cancel"
                variant="outline"
                onPress={() => navigation.goBack()}
              />
              <AppButton
                style={styles.actionButton}
                title="Submit Report"
                loading={loading}
                onPress={handleSubmitReport}
              />
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function FormSection({ children, title }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {children}
    </View>
  );
}

function OptionPill({ active, label, onPress }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={[styles.optionPill, active && styles.optionPillActive]}
    >
      <Ionicons
        name={active ? "checkmark-circle" : "ellipse-outline"}
        size={18}
        color={active ? colors.primary : colors.outline}
      />
      <Text style={[styles.optionText, active && styles.optionTextActive]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: colors.background,
    flex: 1
  },
  keyboard: {
    flex: 1
  },
  content: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl
  },
  card: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: radius.lg,
    borderWidth: 1,
    gap: spacing.xl,
    padding: spacing.xl,
    ...shadow
  },
  intro: {
    color: colors.mutedText,
    fontSize: 15,
    lineHeight: 23
  },
  section: {
    borderTopColor: colors.border,
    borderTopWidth: StyleSheet.hairlineWidth,
    gap: spacing.md,
    paddingTop: spacing.lg
  },
  sectionTitle: {
    color: colors.primary,
    fontSize: 20,
    fontWeight: "900"
  },
  label: {
    color: colors.text,
    fontSize: 13,
    fontWeight: "800"
  },
  optionGroup: {
    gap: spacing.sm
  },
  optionPill: {
    alignItems: "center",
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: radius.md,
    borderWidth: 1,
    flexDirection: "row",
    gap: spacing.sm,
    minHeight: 46,
    paddingHorizontal: spacing.md
  },
  optionPillActive: {
    backgroundColor: colors.primarySoft,
    borderColor: colors.primary
  },
  optionText: {
    color: colors.mutedText,
    flex: 1,
    fontSize: 14,
    fontWeight: "700"
  },
  optionTextActive: {
    color: colors.primary
  },
  wordLimit: {
    color: colors.mutedText,
    fontSize: 12,
    textAlign: "right"
  },
  actions: {
    flexDirection: "row",
    gap: spacing.md
  },
  actionButton: {
    flex: 1
  }
});
