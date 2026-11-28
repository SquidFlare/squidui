declare module "react-native" {
  import type { ComponentType, ReactNode } from "react";
  export type StyleProp<T> = T | T[] | null | undefined;
  export type ViewStyle = Record<string, unknown>;
  export type TextStyle = Record<string, unknown>;
  export type PressableProps = { disabled?: boolean; accessibilityLabel?: string; accessibilityRole?: string; accessibilityState?: Record<string, boolean>; onPress?: () => void; style?: StyleProp<ViewStyle>; children?: ReactNode };
  export type TextInputProps = { value?: string; onChangeText?: (value: string) => void; placeholder?: string; editable?: boolean; accessibilityLabel?: string; style?: StyleProp<TextStyle> };
  export const Pressable: ComponentType<PressableProps>;
  export const Text: ComponentType<{ children?: ReactNode; style?: StyleProp<TextStyle> }>;
  export const View: ComponentType<{ children?: ReactNode; style?: StyleProp<ViewStyle> }>;
  export const ActivityIndicator: ComponentType<{ color?: string }>;
  export const TextInput: ComponentType<TextInputProps>;
}
