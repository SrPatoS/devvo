import { describe, expect, it } from "vitest";
import { getAvatarUrl } from "./avatar";

describe("getAvatarUrl", () => {
  it("converts the app dicebear protocol into a browser URL", () => {
    expect(getAvatarUrl("dicebear://avataaars?seed=Devvo")).toBe("https://api.dicebear.com/7.x/avataaars/svg?seed=Devvo&backgroundColor=transparent");
  });

  it("keeps regular image URLs untouched", () => {
    expect(getAvatarUrl("https://example.com/avatar.png")).toBe("https://example.com/avatar.png");
  });
});
