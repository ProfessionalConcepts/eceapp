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
import { useAuth } from "../context/AuthContext";
import { colors, radius, shadow, spacing } from "../styles/theme";

export default function CreateAccountScreen({ navigation }) {
  const { register } = useAuth();
  const [form, setForm] = useState({
    name: "",
    registrationNumber: "",
    password: "",
    confirmPassword: ""
  });
  const [loading, setLoading] = useState(false);

  const updateField = (name, value) => {
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async () => {
    if (!form.name || !form.registrationNumber || !form.password || !form.confirmPassword) {
      Alert.alert("Incomplete details", "Please fill in all fields before continuing.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      Alert.alert("Password mismatch", "The passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      await register({
        name: form.name,
        registrationNumber: form.registrationNumber,
        password: form.password
      });
      Alert.alert(
        "Account created",
        "Your account was created successfully. Please sign in.",
        [{ text: "Back to sign in", onPress: () => navigation.replace("Login") }]
      );
    } catch (error) {
      Alert.alert("Registration failed", error.message || "Unable to create your account.");
    } finally {
      setLoading(false);
    }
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
            <View style={styles.formArea}>
              <FormInput
                autoCapitalize="words"
                icon="person-outline"
                label="Full Name"
                onChangeText={(value) => updateField("name", value)}
                placeholder="Enter your name"
                value={form.name}
              />
              <FormInput
                autoCapitalize="characters"
                icon="id-card-outline"
                label="Registration Number"
                onChangeText={(value) => updateField("registrationNumber", value)}
                placeholder="ECE/B/XX-XXXXX/XXXX"
                value={form.registrationNumber}
              />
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

            <AppButton title="Create My Account" loading={loading} onPress={handleSubmit} />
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
