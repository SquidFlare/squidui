# Input

`Input` preserves native field attributes and exposes `invalid` to communicate errors to assistive technology.

```tsx
import { Input, Label } from "@squidui/react";

<Label htmlFor="email">Email</Label>
<Input id="email" type="email" invalid={Boolean(error)} aria-describedby="email-error" />
```

Always associate an `Input` with a `Label` and an error message when `invalid` is active.
