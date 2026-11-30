# MVP platform matrix

| Layer | Implementation | Main dependency | Current evidence |
| --- | --- | --- | --- |
| Core | tokens, themes, and messages | TypeScript | workspace build and tests |
| Web | Button, Input, Label, and Card | React 18+ | Vite fixture produces a bundle |
| Electron renderer | Web components | React + Electron renderer | compatible by design; Electron fixture pending |
| Native | Button and Input | React Native 0.74+ | TypeScript build and Expo fixture |
| CLI | init/add/list/diff/doctor | Node 22+ | local smoke tests and registry check |

The MVP does not claim production support for a version combination without matching consumer tests. Native implementations must not import DOM or Radix Web.
