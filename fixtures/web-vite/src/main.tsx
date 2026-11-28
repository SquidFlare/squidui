import { createRoot } from "react-dom/client";
import { Button, Card, Input, Label } from "@squidui/react";
import "./style.css";

function App() {
  return <main><Card aria-labelledby="title"><h1 id="title">SquidUI fixture</h1><Label htmlFor="email">E-mail</Label><Input id="email" type="email" /><Button>Continuar</Button></Card></main>;
}

createRoot(document.getElementById("root")!).render(<App />);
