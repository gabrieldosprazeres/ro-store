import { renderHook, act } from "@testing-library/react";
import { useCountdown } from "../use-countdown";

describe("useCountdown", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("should return minutes and seconds from expiration", () => {
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000).toISOString(); // 10 min
    const { result } = renderHook(() => useCountdown(expiresAt));

    expect(result.current.minutes).toBe(10);
    expect(result.current.seconds).toBe(0);
    expect(result.current.isExpired).toBe(false);
  });

  it("should return expired when time is in the past", () => {
    const expiresAt = new Date(Date.now() - 1000).toISOString();
    const { result } = renderHook(() => useCountdown(expiresAt));

    expect(result.current.isExpired).toBe(true);
    expect(result.current.minutes).toBe(0);
    expect(result.current.seconds).toBe(0);
  });

  it("should decrement after 1 second", () => {
    const expiresAt = new Date(Date.now() + 65 * 1000).toISOString(); // 1min 5s
    const { result } = renderHook(() => useCountdown(expiresAt));

    expect(result.current.minutes).toBe(1);
    expect(result.current.seconds).toBe(5);

    act(() => {
      vi.advanceTimersByTime(1000);
    });

    expect(result.current.minutes).toBe(1);
    expect(result.current.seconds).toBe(4);
  });

  it("should become expired after time runs out", () => {
    const expiresAt = new Date(Date.now() + 2000).toISOString(); // 2 seconds
    const { result } = renderHook(() => useCountdown(expiresAt));

    expect(result.current.isExpired).toBe(false);

    act(() => {
      vi.advanceTimersByTime(3000);
    });

    expect(result.current.isExpired).toBe(true);
  });
});
