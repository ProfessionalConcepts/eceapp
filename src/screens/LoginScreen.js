import React, { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

import AppButton from "../components/AppButton";
import FormInput from "../components/FormInput";
import { useAuth } from "../context/AuthContext";
import { colors, radius, shadow, spacing } from "../styles/theme";

export default function LoginScreen({ navigation }) {
  const { signIn } = useAuth();
  const [rememberMe, setRememberMe] = useState(true);
  const [registrationNumber, setRegistrationNumber] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.keyboard}
      >
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <View style={styles.brandBlock}>
            <View style={styles.logo}>
              <Ionicons name="school" size={40} color={colors.primary} />
            </View>
            <Text style={styles.title}>ECE ExamCare</Text>
            <Text style={styles.subtitle}>
              Academic platform for Electrical and Communication Engineering
            </Text>
          </View>

          <View style={styles.card}>
            <FormInput
              autoCapitalize="characters"
              icon="id-card-outline"
              label="Registration Number"
              onChangeText={setRegistrationNumber}
              placeholder="e.g., ECE/B/01-00000/2020"
              value={registrationNumber}
            />
            <FormInput
              icon="lock-closed-outline"
              label="Password"
              onChangeText={setPassword}
              placeholder="Password"
              secureTextEntry
              value={password}
            />

            <View style={styles.optionsRow}>
              <View style={styles.rememberRow}>
                <Switch
                  ios_backgroundColor={colors.surfaceRaised}
                  onValueChange={setRememberMe}
                  thumbColor={rememberMe ? colors.primary : colors.surface}
                  trackColor={{ false: colors.surfaceRaised, true: colors.primarySoft }}
                  value={rememberMe}
                />
                <Text style={styles.optionText}>Remember me</Text>
              </View>
              <Text style={styles.link}>Forgot password?</Text>
            </View>

            <AppButton
              title="Sign in"
              loading={loading}
              onPress={async () => {
                setLoading(true);
                try {
                  const user = await signIn(registrationNumber.trim(), password);
                  navigation.replace(user.role === "lecturer" ? "Reports" : "Dashboard");
                } catch (error) {
                  Alert.alert("Sign in failed", error.message || "Invalid credentials.");
                } finally {
                  setLoading(false);
                }
              }}
            />

            <View style={styles.dividerRow}>
              <View style={styles.line} />
              <Text style={styles.dividerText}>New to ExamCare?</Text>
              <View style={styles.line} />
            </View>

            <AppButton
              icon="person-add-outline"
              title="Create Account"
              variant="outline"
              onPress={() => navigation.navigate("CreateAccount")}
            />
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>2026 ECE Department. All rights reserved.</Text>
            <Text style={styles.footerLinks}>Help   Privacy   Terms</Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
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
  brandBlock: {
    alignItems: "center",
    marginBottom: spacing.xl
  },
  logo: {
    alignItems: "center",
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: radius.lg,
    borderWidth: 1,
    height: 92,
    justifyContent: "center",
    marginBottom: spacing.lg,
    width: 92,
    ...shadow
  },
  title: {
    color: colors.primary,
    fontSize: 34,
    fontWeight: "900",
    textAlign: "center"
  },
  subtitle: {
    color: colors.mutedText,
    fontSize: 14,
    lineHeight: 21,
    marginTop: spacing.sm,
    textAlign: "center"
  },
  card: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: radius.lg,
    borderWidth: 1,
    gap: spacing.lg,
    padding: spacing.xl,
    ...shadow
  },
  optionsRow: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between"
  },
  rememberRow: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing.sm
  },
  optionText: {
    color: colors.mutedText,
    fontSize: 13
  },
  link: {
    color: colors.primary,
    fontSize: 13,
    fontWeight: "800"
  },
  dividerRow: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing.sm
  },
  line: {
    backgroundColor: colors.border,
    flex: 1,
    height: StyleSheet.hairlineWidth
  },
  dividerText: {
    color: colors.mutedText,
    fontSize: 13
  },
  footer: {
    alignItems: "center",
    gap: spacing.sm,
    marginTop: spacing.xl
  },
  footerText: {
    color: colors.outline,
    fontSize: 12
  },
  footerLinks: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: "700"
  }
});
