import { describe, expect, it } from "vitest";
import { getNativeButtonA11yProps } from "./contracts.js";

describe("native accessibility contracts", () => {
  it("maps disabled and loading into native accessibility state", () => {
    expect(getNativeButtonA11yProps({ disabled: true, loading: true })).toEqual({
      accessible: true,
      accessibilityRole: "button",
      accessibilityState: { disabled: true, busy: true }
    });
  });
});
