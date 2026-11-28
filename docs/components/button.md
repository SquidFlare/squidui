# Button

`Button` é um botão Web acessível com variantes semânticas e estado de carregamento.

```tsx
import { Button } from "@squidui/react";

<Button variant="primary" onClick={save} loading={saving}>Salvar</Button>
```

O estado `loading` desabilita a interação e expõe `aria-busy`. Use um texto visível que continue compreensível quando o estado mudar.
