# Button

`Button` is an accessible Web button with semantic variants and a loading state.

```tsx
import { Button } from "@squidui/react";

<Button variant="primary" onClick={save} loading={saving}>Save</Button>
```

The `loading` state prevents interaction and exposes `aria-busy`. Use a visible label that remains understandable when the state changes.
