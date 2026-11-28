# Fixture Expo

Esta fixture descreve o consumo mínimo do pacote `@squidui/native` em Expo. A implementação nativa concreta será adicionada quando a matriz Expo/React Native for fixada; os tokens e contratos de acessibilidade já são compartilháveis.

O exemplo executável está em `App.tsx` e usa `Button` e `Input` nativos.

```tsx
import { getNativeButtonA11yProps } from "@squidui/native";

const accessibility = getNativeButtonA11yProps({ loading: isSaving });
```

A fixture não adiciona Expo ao workspace principal para manter a instalação do MVP pequena.
