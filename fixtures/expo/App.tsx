import { useState } from "react";
import { SafeAreaView, Text } from "react-native";
import { Button, Input } from "@squidui/native";

export default function App() {
  const [email, setEmail] = useState("");
  return <SafeAreaView style={{ padding: 24, gap: 12 }}>
    <Text accessibilityRole="header">SquidUI Native fixture</Text>
    <Input accessibilityLabel="E-mail" value={email} onChangeText={setEmail} placeholder="you@example.com" />
    <Button onPress={() => undefined}>Continuar</Button>
  </SafeAreaView>;
}
