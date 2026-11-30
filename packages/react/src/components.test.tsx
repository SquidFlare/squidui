import { createElement } from "react";
import { describe, expect, it } from "vitest";
import { Button } from "./button.js";
import { Card } from "./card.js";
import { Input } from "./input.js";
import { Label } from "./label.js";
import { Alert } from "./alert.js";
import { Badge } from "./badge.js";
import { Checkbox } from "./checkbox.js";
import { Separator } from "./separator.js";
import { Skeleton } from "./skeleton.js";
import { Switch } from "./switch.js";
import { Tabs } from "./tabs.js";
import { Carousel } from "./carousel.js";
import { Chart } from "./chart.js";
import { cn } from "./cn.js";

describe("SquidUI React MVP components", () => {
  it("exposes accessible button loading state", () => {
    const element = Button({ loading: true, children: "Save" });
    expect(element.props["aria-busy"]).toBe(true);
    expect(element.props.disabled).toBe(true);
    expect(element.props.children).toBe("Loading…");
  });

  it("keeps input, label and card composable", () => {
    const input = Input({ id: "email", invalid: true });
    const label = Label({ htmlFor: "email", children: "Email" });
    const card = Card({ children: [label, input] });
    expect(input.props["aria-invalid"]).toBe(true);
    expect(label.props.htmlFor).toBe("email");
    expect(card.type).toBe("section");
  });

  it("exposes accessible contracts for the expanded primitives", () => {
    expect(Badge({ children: "New" }).type).toBe("span");
    expect(Checkbox({ "aria-label": "Accept terms" }).props.type).toBe("checkbox");
    expect(createElement(Switch, { "aria-label": "Enable alerts" }).type).toBe(Switch);
    expect(Separator({}).props.role).toBe("separator");
    expect(Skeleton({}).props["aria-hidden"]).toBe("true");
    expect(Alert({ children: "Heads up" }).props.role).toBe("alert");
    expect(createElement(Tabs, { items: [{ value: "one", label: "One", content: "Content" }] }).type).toBe(Tabs);
    expect(createElement(Carousel, { items: ["One", "Two"] }).type).toBe(Carousel);
    expect(Chart({ data: [{ label: "Mon", value: 12 }] }).type).toBe("div");
    expect(Chart({ type: "donut", data: [{ label: "Web", value: 64 }, { label: "Native", value: 36 }] }).props.className).toContain("squid-chart-donut");
    expect(Chart({ type: "bar", data: [{ label: "A", value: 4 }] }).props.className).toContain("squid-chart-bar");
  });

  it("merges Tailwind utility classes with consumer overrides", () => {
    expect(cn("rounded-md bg-squid-primary p-2", false, "bg-squid-secondary p-4 custom-class")).toBe("rounded-md bg-squid-secondary p-4 custom-class");
    expect(cn("px-4 py-2 text-sm text-squid-foreground", "px-6")).toBe("px-6 py-2 text-sm text-squid-foreground");
    expect(cn("bg-squid-destructive hover:bg-squid-destructive/90")).toBe("bg-squid-destructive hover:bg-squid-destructive/90");
  });
});
