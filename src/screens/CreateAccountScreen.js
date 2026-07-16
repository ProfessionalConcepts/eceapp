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
import { colors, radius, shadow, spacing } from "../styles/theme";

export default function CreateAccountScreen({ navigation }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    registrationNumber: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const updateField = (name, value) => {
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = () => {
    if (step === 1) {
      setStep(2);
      return;
    }

    Alert.alert(
      "Account created",
      "A verification email has been sent to your university address.",
      [{ text: "Back to sign in", onPress: () => navigation.replace("Login") }]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.keyboard}
      >
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={20} color={colors.primary} />
            <Text style={styles.backText}>Back to Login</Text>
          </Pressable>

          <View style={styles.heading}>
            <Text style={styles.title}>Join ECE ExamCare</Text>
            <Text style={styles.subtitle}>Secure access to your academic records</Text>
          </View>

          <View style={styles.card}>
            <View style={styles.steps}>
              <StepIndicator active={step >= 1} label="Identity" number="1" />
              <View style={[styles.stepLine, step >= 2 && styles.stepLineActive]} />
              <StepIndicator active={step >= 2} label="Security" number="2" />
            </View>

            {step === 1 ? (
              <View style={styles.formArea}>
                <FormInput
                  autoCapitalize="characters"
                  icon="id-card-outline"
                  label="Registration Number"
                  onChangeText={(value) => updateField("registrationNumber", value)}
                  placeholder="ECE/B/XX-XXXXX/XXXX"
                  value={form.registrationNumber}
                />
                <FormInput
                  autoCapitalize="none"
                  icon="mail-outline"
                  keyboardType="email-address"
                  label="Official University Email"
                  onChangeText={(value) => updateField("email", value)}
                  placeholder="student@university.ac.ke"
                  value={form.email}
                />
              </View>
            ) : (
              <View style={styles.formArea}>
                <FormInput
                  icon="lock-closed-outline"
                  label="Create Password"
                  onChangeText={(value) => updateField("password", value)}
                  placeholder="Password"
                  secureTextEntry
                  value={form.password}
                />
                <FormInput
                  icon="shield-checkmark-outline"
                  label="Confirm Password"
                  onChangeText={(value) => updateField("confirmPassword", value)}
                  placeholder="Confirm password"
                  secureTextEntry
                  value={form.confirmPassword}
                />
                <View style={styles.notice}>
                  <Text style={styles.noticeText}>
                    By creating an account, you agree to the Department of ECE Data Privacy
                    Policy regarding academic records.
                  </Text>
                </View>
              </View>
            )}

            <AppButton
              title={step === 1 ? "Verify Identity" : "Create My Account"}
              onPress={handleSubmit}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function StepIndicator({ active, label, number }) {
  return (
    <View style={styles.step}>
      <View style={[styles.stepCircle, active && styles.stepCircleActive]}>
        <Text style={[styles.stepNumber, active && styles.stepNumberActive]}>{number}</Text>
      </View>
      <Text style={[styles.stepLabel, active && styles.stepLabelActive]}>{label}</Text>
    </View>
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
    flexGrow: 1,
    justifyContent: "center",
    padding: spacing.xl
  },
  backButton: {
    alignItems: "center",
    alignSelf: "center",
    flexDirection: "row",
    gap: spacing.xs,
    marginBottom: spacing.lg,
    minHeight: 44
  },
  backText: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: "800"
  },
  heading: {
    alignItems: "center",
    marginBottom: spacing.xl
  },
  title: {
    color: colors.primary,
    fontSize: 30,
    fontWeight: "900",
    textAlign: "center"
  },
  subtitle: {
    color: colors.mutedText,
    fontSize: 14,
    marginTop: spacing.sm,
    textAlign: "center"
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
  steps: {
    alignItems: "center",
    flexDirection: "row"
  },
  step: {
    alignItems: "center",
    gap: spacing.xs
  },
  stepCircle: {
    alignItems: "center",
    borderColor: colors.border,
    borderRadius: radius.pill,
    borderWidth: 2,
    height: 34,
    justifyContent: "center",
    width: 34
  },
  stepCircleActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary
  },
  stepNumber: {
    color: colors.outline,
    fontWeight: "900"
  },
  stepNumberActive: {
    color: colors.onPrimary
  },
  stepLabel: {
    color: colors.outline,
    fontSize: 10,
    fontWeight: "900",
    textTransform: "uppercase"
  },
  stepLabelActive: {
    color: colors.primary
  },
  stepLine: {
    backgroundColor: colors.border,
    flex: 1,
    height: 2,
    marginHorizontal: spacing.md
  },
  stepLineActive: {
    backgroundColor: colors.primary
  },
  formArea: {
    gap: spacing.lg
  },
  notice: {
    backgroundColor: colors.surfaceMuted,
    borderRadius: radius.md,
    padding: spacing.md
  },
  noticeText: {
    color: colors.mutedText,
    fontSize: 12,
    fontStyle: "italic",
    lineHeight: 18
  }
});
