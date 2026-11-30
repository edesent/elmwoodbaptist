"use client";

import { useEffect } from "react";

// When someone arrives at a page with a "#section" tag on the address (like
// /man-camp#grand-prize from the Giveaways menu link), the browser jumps to that
// section. This then quietly removes the tag from the address, so refreshing the
// page starts back at the top instead of jumping down again.
export default function ClearHash() {
  useEffect(() => {
    if (!window.location.hash) return;
    const timer = window.setTimeout(() => {
      const { pathname, search } = window.location;
      window.history.replaceState(window.history.state, "", pathname + search);
    }, 800);
    return () => window.clearTimeout(timer);
  }, []);
  return null;
}
