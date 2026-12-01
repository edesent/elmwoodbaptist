"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// When someone arrives at a page with a "#section" tag on the address (like
// /man-camp#grand-prize from the Giveaways menu link), the browser jumps to that
// section. This then quietly removes the tag from the address, so refreshing the
// page starts back at the top instead of jumping down again.
// It runs on every page change, since the Man Camp menu stays loaded between pages.
export default function ClearHash() {
  const pathname = usePathname();

  useEffect(() => {
    if (!window.location.hash) return;
    const timer = window.setTimeout(() => {
      const { pathname: path, search } = window.location;
      window.history.replaceState(window.history.state, "", path + search);
    }, 800);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  return null;
}
