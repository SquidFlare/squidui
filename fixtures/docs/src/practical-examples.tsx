import { useEffect, useState } from "react";
import { createRoot, type Root } from "react-dom/client";
import { Alert, Avatar, Badge, Button, Card, Carousel, Chart, Checkbox, Dialog, Input, Label, Separator, Skeleton, Switch, Tabs, Tooltip } from "@squidui/react";

export type PracticalComponentName = "Button" | "Input" | "Chart" | "Carousel" | "Label" | "Card" | "Badge" | "Avatar" | "Checkbox" | "Switch" | "Separator" | "Skeleton" | "Alert" | "Tooltip" | "Tabs" | "Dialog";
const exampleNames: PracticalComponentName[] = ["Button", "Input", "Chart", "Carousel", "Label", "Card", "Badge", "Avatar", "Checkbox", "Switch", "Separator", "Skeleton", "Alert", "Tooltip", "Tabs", "Dialog"];

function ExampleFrame({ children }: { children: React.ReactNode }) { return <div className="practical-example-frame">{children}</div>; }

function PracticalExample({ name }: { name: PracticalComponentName }) {
  const [notifications, setNotifications] = useState(true);
  const [accepted, setAccepted] = useState(false);
  if (name === "Button") return <ExampleFrame><div className="practical-row"><Button variant="primary">Save workspace</Button><Button variant="outline">Preview changes</Button></div></ExampleFrame>;
  if (name === "Input") return <ExampleFrame><div className="practical-form"><Label htmlFor="practical-project-name">Workspace name</Label><Input id="practical-project-name" placeholder="Acme Studio" /><small>Use a name your team will recognize.</small></div></ExampleFrame>;
  if (name === "Label") return <ExampleFrame><div className="practical-form"><Label htmlFor="practical-owner-email">Owner email</Label><Input id="practical-owner-email" type="email" placeholder="team@example.com" /></div></ExampleFrame>;
  if (name === "Card") return <ExampleFrame><Card><div className="practical-card-copy"><Badge variant="secondary">Draft</Badge><strong>Workspace settings</strong><p>Keep project details grouped in a focused surface.</p><Button variant="outline">Open settings</Button></div></Card></ExampleFrame>;
  if (name === "Badge") return <ExampleFrame><div className="practical-row"><Badge>Published</Badge><Badge variant="secondary">Draft</Badge><Badge variant="destructive">Needs review</Badge></div></ExampleFrame>;
  if (name === "Avatar") return <ExampleFrame><div className="practical-row"><Avatar fallback="SF" alt="SquidFlare team" /><div><strong>SquidFlare team</strong><small className="practical-muted">Design system maintainers</small></div></div></ExampleFrame>;
  if (name === "Checkbox") return <ExampleFrame><label className="practical-setting"><Checkbox checked={accepted} onChange={(event) => setAccepted(event.currentTarget.checked)} aria-label="Accept publishing terms" /><span><strong>Accept publishing terms</strong><small>Required before publishing the workspace.</small></span></label></ExampleFrame>;
  if (name === "Switch") return <ExampleFrame><div className="practical-setting"><span><strong>Email notifications</strong><small>Send activity updates to the team.</small></span><div className="practical-control"><Switch checked={notifications} onCheckedChange={setNotifications} aria-label="Email notifications" /><Badge variant={notifications ? "default" : "secondary"}>{notifications ? "Enabled" : "Paused"}</Badge></div></div></ExampleFrame>;
  if (name === "Separator") return <ExampleFrame><div className="practical-separator-example"><div><strong>Workspace</strong><span>Acme Studio</span></div><Separator /><div><strong>Owner</strong><span>team@example.com</span></div></div></ExampleFrame>;
  if (name === "Skeleton") return <ExampleFrame><div className="practical-loading"><Skeleton className="h-5 w-40" /><Skeleton className="h-4 w-full" /><Skeleton className="h-10 w-28" /></div></ExampleFrame>;
  if (name === "Alert") return <ExampleFrame><Alert title="Payment needs attention" variant="destructive">Add a billing method before publishing this workspace.</Alert></ExampleFrame>;
  if (name === "Tooltip") return <ExampleFrame><Tooltip content="Copy the workspace link"><Button variant="outline">Share workspace</Button></Tooltip><small className="practical-muted">Focus or hover the action for help.</small></ExampleFrame>;
  if (name === "Tabs") return <ExampleFrame><Tabs items={[{ value: "overview", label: "Overview", content: <p>Project health and publishing status.</p> }, { value: "activity", label: "Activity", content: <p>Three teammates updated this project today.</p> }]} /></ExampleFrame>;
  if (name === "Dialog") return <ExampleFrame><Dialog title="Delete workspace" description="This removes the workspace from your team." trigger={<Button variant="destructive">Delete workspace</Button>}><div className="practical-row"><Button variant="ghost">Cancel</Button><Button variant="destructive">Delete</Button></div></Dialog></ExampleFrame>;
  if (name === "Carousel") return <ExampleFrame><Carousel items={[<div key="one"><strong>Ship with clarity.</strong><p>Keep related stories easy to scan.</p></div>, <div key="two"><strong>Own the source.</strong><p>Compose each slide in your application.</p></div>]} /></ExampleFrame>;
  return <ExampleFrame><div className="practical-chart"><div><strong>Weekly activity</strong><Badge variant="secondary">+18%</Badge></div><Chart type="line" data={[{ label: "Mon", value: 24 }, { label: "Tue", value: 38 }, { label: "Wed", value: 30 }, { label: "Thu", value: 52 }]} color="var(--blue)" /><small className="practical-muted">A nearby summary keeps the trend understandable without relying on color alone.</small></div></ExampleFrame>;
}

function PracticalExamplesSection({ name }: { name: PracticalComponentName }) { return <section className="component-detail-section practical-example-section" id="practical-example"><div className="section-eyebrow">PRACTICAL EXAMPLE / {name.toUpperCase()}</div><h2>Use it in a <em>real screen.</em></h2><p>This example shows the component in a common product workflow. Interact with it to see the state and behavior that consumers get.</p><PracticalExample name={name} /></section>; }

export function PracticalExamplesMount() {
  useEffect(() => {
    let mountedHost: HTMLElement | undefined;
    let mountedRoot: Root | undefined;
    const render = () => {
      const page = document.querySelector<HTMLElement>(".component-page");
      const name = page?.querySelector(".component-hero h1")?.textContent?.trim() as PracticalComponentName | undefined;
      const customization = document.getElementById("customization");
      if (!page || !customization || !name || !exampleNames.includes(name)) { mountedRoot?.unmount(); mountedHost?.remove(); mountedRoot = undefined; mountedHost = undefined; return; }
      if (mountedHost?.isConnected && mountedHost.dataset.component === name) return;
      mountedRoot?.unmount(); mountedHost?.remove();
      mountedHost = document.createElement("div"); mountedHost.dataset.component = name; mountedHost.className = "practical-example-mount";
      customization.insertAdjacentElement("beforebegin", mountedHost);
      mountedRoot = createRoot(mountedHost); mountedRoot.render(<PracticalExamplesSection name={name} />);
    };
    render();
    const observer = new MutationObserver(render); observer.observe(document.getElementById("root")!, { childList: true, subtree: true });
    return () => { observer.disconnect(); mountedRoot?.unmount(); mountedHost?.remove(); };
  }, []);
  return null;
}
