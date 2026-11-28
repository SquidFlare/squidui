import type { ReactNode } from "react";
import { ActivityIndicator, Pressable, Text } from "react-native";
import { getNativeButtonA11yProps, type NativeButtonVariant } from "./contracts.js";

export type NativeButtonProps = {
  variant?: NativeButtonVariant;
  disabled?: boolean;
  loading?: boolean;
  accessibilityLabel?: string;
  onPress?: () => void;
  children?: ReactNode;
};

export function Button({ variant = "primary", disabled = false, loading = false, accessibilityLabel, onPress, children }: NativeButtonProps) {
  const accessibility = getNativeButtonA11yProps({ disabled, loading, variant, accessibilityLabel });
  return <Pressable {...accessibility} disabled={disabled || loading} onPress={onPress} style={{ padding: 12, borderRadius: 8, backgroundColor: variant === "primary" ? "#0f766e" : "#ffffff" }}>
    {loading ? <ActivityIndicator color={variant === "primary" ? "#ffffff" : "#171717"} /> : <Text style={{ color: variant === "primary" ? "#ffffff" : "#171717" }}>{children}</Text>}
  </Pressable>;
}
