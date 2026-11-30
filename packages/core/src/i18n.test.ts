import { describe, expect, it } from "vitest";
import { getMessages } from "./i18n.js";

describe("SquidUI core messages", () => {
  it("provides English and Brazilian Portuguese messages", () => {
    expect(getMessages("en").close).toBe("Close");
    expect(getMessages("pt-BR").close).toBe("Fechar");
    expect(getMessages("zh-CN").close).toBe("关闭");
  });

  it("uses English as the default locale", () => {
    expect(getMessages().loading).toBe("Loading");
  });
});
