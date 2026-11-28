import { TextInput } from "react-native";

export type InputProps = { value?: string; onChangeText?: (value: string) => void; placeholder?: string; disabled?: boolean; accessibilityLabel?: string };

export function Input({ disabled = false, ...props }: InputProps) {
  return <TextInput editable={!disabled} {...props} style={{ minHeight: 40, borderWidth: 1, borderColor: "#d4d4d4", borderRadius: 8, paddingHorizontal: 12 }} />;
}
