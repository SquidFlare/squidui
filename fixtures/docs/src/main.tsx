import { createRoot } from "react-dom/client";
import { Button, Card, Input, Label } from "@squidui/react";
import "./style.css";

const components = [
  { name: "Button", path: "packages/react/src/button.tsx", status: "MVP", description: "Ação acessível com variantes e estado de loading." },
  { name: "Input", path: "packages/react/src/input.tsx", status: "MVP", description: "Campo nativo com estado invalid e composição com Label." },
  { name: "Label", path: "packages/react/src/label.tsx", status: "MVP", description: "Rótulo semântico para campos de formulário." },
  { name: "Card", path: "packages/react/src/card.tsx", status: "MVP", description: "Contêiner semântico para conteúdo relacionado." }
];

function App() {
  return <div className="shell">
    <header className="topbar"><a className="brand" href="#top"><span className="mark">S</span> SquidUI</a><nav><a href="#components">Components</a><a href="#installation">Installation</a><a href="#native">Native</a><a href="https://github.com/SquidFlare/squidui" target="_blank" rel="noreferrer">GitHub ↗</a></nav></header>
    <main id="top">
      <section className="hero"><p className="eyebrow">SQUIDFLARE DESIGN SYSTEM</p><h1>Componentes que o seu produto pode chamar de seus.</h1><p className="lede">SquidUI é um design system multiplataforma com tokens compartilhados, componentes Web/Native e instalação copy-source editável.</p><div className="actions"><a className="button primary" href="#installation">Começar agora</a><a className="button secondary" href="#components">Ver componentes</a></div></section>
      <section className="grid two" id="installation"><Card><p className="eyebrow">NPM SDK</p><h2>Instalação por pacote</h2><p>Use os pacotes compilados quando quiser uma API pronta e versionada.</p><pre><code>pnpm add @squidui/core @squidui/react react</code></pre><pre><code>{`import { Button } from "@squidui/react";\n\n<Button>Continuar</Button>`}</code></pre></Card><Card><p className="eyebrow">COPY-SOURCE CLI</p><h2>Seu código, seu projeto</h2><p>Copie múltiplos componentes para uma pasta local, legível e editável.</p><pre><code>pnpm dlx @squidui/cli init{`\n`}pnpm dlx @squidui/cli add button input label card --dir src/components/ui</code></pre><p className="note">Conflitos exigem <code>--force</code> explícito.</p></Card></section>
      <section id="components"><div className="section-heading"><div><p className="eyebrow">CATALOG</p><h2>Componentes Web</h2></div><span className="count">{components.length} no MVP</span></div><div className="component-grid">{components.map((component) => <Card key={component.name}><div className="card-top"><span className="pill">{component.status}</span><code>{component.name}</code></div><h3>{component.name}</h3><p>{component.description}</p><a className="source" href={`https://github.com/SquidFlare/squidui/blob/master/${component.path}`} target="_blank" rel="noreferrer">Ver source ↗</a></Card>)}</div></section>
      <section className="grid two" id="native"><Card><p className="eyebrow">REACT NATIVE / EXPO</p><h2>Mesmos contratos, implementação nativa</h2><p>O pacote Native não usa DOM nem Radix Web. Button e Input usam Pressable e TextInput, com estados de acessibilidade nativos.</p><pre><code>pnpm add @squidui/core @squidui/native react-native</code></pre></Card><Card><p className="eyebrow">FORM EXAMPLE</p><h2>Composição acessível</h2><Label htmlFor="docs-email">E-mail</Label><Input id="docs-email" placeholder="you@example.com" type="email" /><Button>Salvar exemplo</Button></Card></section>
    </main><footer><span>SquidUI by SquidFlare</span><span>MIT pending · npm release gated</span></footer>
  </div>;
}

createRoot(document.getElementById("root")!).render(<App />);
