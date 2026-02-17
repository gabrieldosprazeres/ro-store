"use client";

import { useEffect, useState } from "react";

export function useCountdown(expiresAt: string) {
  const [remaining, setRemaining] = useState(() =>
    Math.max(0, Math.floor((new Date(expiresAt).getTime() - Date.now()) / 1000))
  );

  useEffect(() => {
    const target = new Date(expiresAt).getTime();
    if (target <= Date.now()) return;

    const interval = setInterval(() => {
      const diff = Math.max(0, Math.floor((target - Date.now()) / 1000));
      setRemaining(diff);
      if (diff <= 0) clearInterval(interval);
    }, 1000);

    return () => clearInterval(interval);
  }, [expiresAt]);

  return {
    minutes: Math.floor(remaining / 60),
    seconds: remaining % 60,
    isExpired: remaining <= 0,
  };
}
