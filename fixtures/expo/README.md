# Expo fixture

This fixture describes the minimum consumption of `@squidui/native` in Expo. The concrete Native implementation will evolve as the Expo/React Native matrix is finalized; shared tokens and accessibility contracts are already available.

The executable example is in `App.tsx` and uses native `Button` and `Input`.

```tsx
import { getNativeButtonA11yProps } from "@squidui/native";

const accessibility = getNativeButtonA11yProps({ loading: isSaving });
```

Expo is not added to the main workspace to keep the MVP installation small.
