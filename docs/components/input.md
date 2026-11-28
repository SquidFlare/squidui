# Input

`Input` preserva os atributos nativos do campo e expõe `invalid` para comunicar erro ao leitor de tela.

```tsx
import { Input, Label } from "@squidui/react";

<Label htmlFor="email">E-mail</Label>
<Input id="email" type="email" invalid={Boolean(error)} aria-describedby="email-error" />
```

Sempre associe um `Label` e uma mensagem de erro quando `invalid` estiver ativo.
