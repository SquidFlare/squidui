import { describe, expect, it } from "vitest";
import { darkTheme, lightTheme, toCssVariables } from "./tokens.js";

describe("SquidUI core tokens", () => {
  it("exposes semantic light and dark themes", () => {
    expect(lightTheme.color.background).toBe("#ffffff");
    expect(darkTheme.color.background).toBe("#171717");
    expect(darkTheme.color.primaryForeground).not.toBe(lightTheme.color.primaryForeground);
  });

  it("flattens tokens into stable CSS custom properties", () => {
    const variables = toCssVariables(lightTheme);
    expect(variables["--squid-color-surface-muted"]).toBe("#f5f5f5");
    expect(variables["--squid-spacing-2xl"]).toBe("2rem");
    expect(variables["--squid-motion-normal"]).toBe("200ms");
  });
});