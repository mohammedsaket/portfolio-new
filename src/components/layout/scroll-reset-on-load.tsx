"use client";

import { useEffect } from "react";

/**
 * Ensures landing page starts at top on refresh/revisit.
 */
export function ScrollResetOnLoad() {
  useEffect(() => {
    const previous = history.scrollRestoration;
    history.scrollRestoration = "manual";
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });

    return () => {
      history.scrollRestoration = previous;
    };
  }, []);

  return null;
}
