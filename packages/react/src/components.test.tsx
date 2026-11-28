import { describe, expect, it } from "vitest";
import { Button } from "./button.js";
import { Card } from "./card.js";
import { Input } from "./input.js";
import { Label } from "./label.js";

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
});
