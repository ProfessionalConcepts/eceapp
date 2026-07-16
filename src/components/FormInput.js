import React, { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, radius, spacing } from "../styles/theme";

export default function FormInput({
  label,
  icon,
  secureTextEntry,
  multiline,
  readOnly,
  style,
  ...inputProps
}) {
  const [visible, setVisible] = useState(false);
  const isSecure = Boolean(secureTextEntry);

  return (
    <View style={[styles.wrapper, style]}>
      <Text style={styles.label}>{label}</Text>
      <View style={[styles.inputShell, readOnly && styles.readOnly, multiline && styles.multilineShell]}>
        {icon ? <Ionicons name={icon} size={19} color={colors.outline} style={styles.icon} /> : null}
        <TextInput
          editable={!readOnly}
          multiline={multiline}
          placeholderTextColor={colors.outline}
          secureTextEntry={isSecure && !visible}
          style={[styles.input, multiline && styles.multiline]}
          {...inputProps}
        />
        {isSecure ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={visible ? "Hide password" : "Show password"}
            onPress={() => setVisible((value) => !value)}
            style={styles.visibilityButton}
          >
            <Ionicons name={visible ? "eye-off" : "eye"} size={20} color={colors.outline} />
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: spacing.sm
  },
  label: {
    color: colors.text,
    fontSize: 13,
    fontWeight: "700"
  },
  inputShell: {
    minHeight: 48,
    alignItems: "center",
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: radius.md,
    borderWidth: 1,
    flexDirection: "row",
    paddingHorizontal: spacing.md
  },
  readOnly: {
    backgroundColor: colors.surfaceMuted
  },
  multilineShell: {
    alignItems: "flex-start",
    minHeight: 128,
    paddingTop: spacing.md
  },
  icon: {
    marginRight: spacing.sm
  },
  input: {
    color: colors.text,
    flex: 1,
    fontSize: 15,
    minHeight: 44,
    paddingVertical: 0
  },
  multiline: {
    minHeight: 104,
    textAlignVertical: "top"
  },
  visibilityButton: {
    minHeight: 44,
    minWidth: 40,
    alignItems: "center",
    justifyContent: "center"
  }
});
