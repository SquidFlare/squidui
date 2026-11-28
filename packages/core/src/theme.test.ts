import { describe, expect, it } from "vitest";
import { getThemeAttribute, getThemeVariables } from "./theme.js";

describe("SquidUI theme helpers", () => {
  it("supports light, dark and system modes", () => {
    expect(getThemeAttribute("light")).toBe("light");
    expect(getThemeAttribute("dark")).toBe("dark");
    expect(getThemeAttribute("system")).toBe("system");
  });

  it("returns variables for a selected color scheme", () => {
    expect(getThemeVariables("dark")["--squid-color-background"]).toBe("#171717");
  });
});