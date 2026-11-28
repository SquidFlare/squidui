# Native Button e Input

`@squidui/native` fornece implementações React Native que não dependem de DOM ou Radix Web.

```tsx
import { Button, Input } from "@squidui/native";

<Input accessibilityLabel="E-mail" value={email} onChangeText={setEmail} />
<Button loading={saving} onPress={save}>Salvar</Button>
```

`Button` mapeia loading/disabled para `accessibilityState` e usa `Pressable`. `Input` usa `TextInput` e preserva `accessibilityLabel`. A aplicação consumidora deve fornecer React Native/Expo como peer dependency.
