import { renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

const state = vi.hoisted(() => ({ hydrated: false, reduced: true }));
vi.mock("@tanstack/react-router", () => ({ useHydrated: () => state.hydrated }));
vi.mock("framer-motion", async (original) => ({
  ...(await original<typeof import("framer-motion")>()),
  useReducedMotion: () => state.reduced,
}));
import { useHydratedReducedMotion } from "@/components/site/motion";

describe("Motion preference on initial page load", () => {
  afterEach(() => {
    state.hydrated = false;
    state.reduced = true;
  });
  it("keeps the server layout until hydration then respects reduced motion", () => {
    const { result, rerender } = renderHook(() => useHydratedReducedMotion());
    expect(result.current).toBe(false);
    state.hydrated = true;
    rerender();
    expect(result.current).toBe(true);
    state.reduced = false;
    rerender();
    expect(result.current).toBe(false);
  });
});
