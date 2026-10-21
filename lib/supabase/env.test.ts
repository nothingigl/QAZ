import { afterEach, describe, expect, it, vi } from "vitest";
import { getSupabaseConfig } from "@/lib/supabase/env";

describe("Supabase environment", () => {
  afterEach(() => vi.unstubAllEnvs());

  it("treats documented placeholders as missing configuration", () => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://your-project.supabase.co");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", "sb_publishable_replace_me");
    expect(getSupabaseConfig()).toBeNull();
  });

  it("accepts a valid hosted Supabase origin", () => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://sample.supabase.co/path");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", "sb_publishable_test_value");
    expect(getSupabaseConfig()).toEqual({ url: "https://sample.supabase.co", key: "sb_publishable_test_value" });
  });
});
