# Native Button and Input

`@squidui/native` provides React Native implementations without a DOM or Radix Web dependency.

```tsx
import { Button, Input } from "@squidui/native";

<Input accessibilityLabel="Email" value={email} onChangeText={setEmail} />
<Button loading={saving} onPress={save}>Save</Button>
```

`Button` maps loading and disabled states to `accessibilityState` and uses `Pressable`. `Input` uses `TextInput` and preserves `accessibilityLabel`. The consuming application must provide React Native or Expo as a peer dependency.
