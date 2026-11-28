# Matriz de plataformas do MVP

| Camada | Implementação | Dependência principal | Evidência atual |
| --- | --- | --- | --- |
| Core | tokens, temas e mensagens | TypeScript | build e testes do workspace |
| Web | Button, Input, Label e Card | React 18+ | fixture Vite produz bundle |
| Electron renderer | componentes Web | React + Electron renderer | compatível por desenho; fixture Electron pendente |
| Native | Button e Input | React Native 0.74+ | build TypeScript e fixture Expo |
| CLI | init/add/list/diff/doctor | Node 22+ | smoke tests locais e registry check |

O MVP não declara suporte de produção para uma combinação de versões sem teste de consumidor correspondente. A implementação Native não importa DOM nem Radix Web.
