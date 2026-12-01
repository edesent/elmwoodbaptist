"use client";

import { useEffect, useState } from "react";
import { REGISTER_URL, REGISTRATION_OPENS, REGISTRATION_OPENS_LABEL } from "@/components/mancamp/brand";

const base =
  "inline-block font-display text-lg font-semibold uppercase tracking-[0.15em] px-9 py-4 rounded-sm border-2 transition-colors";

// Before registration opens, this shows a plain "Registration Opens January 4" box that
// does not link anywhere. Once the opening date arrives, it turns into the real button
// to the Tithe.ly registration form, with no one needing to change anything.
export default function RegisterButton({ label = "Register for Man Camp X" }: { label?: string }) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const opens = new Date(REGISTRATION_OPENS).getTime();
    const check = () => setIsOpen(Date.now() >= opens);
    check();
    // Check again every minute, in case someone has the page open as registration opens.
    const timer = window.setInterval(check, 60 * 1000);
    return () => window.clearInterval(timer);
  }, []);

  if (!isOpen) {
    return (
      <span
        className={`${base} border-bark/30 bg-canvas text-bark/70 cursor-not-allowed`}
        aria-disabled="true"
      >
        Registration Opens {REGISTRATION_OPENS_LABEL.replace(/, \d{4}$/, "")}
      </span>
    );
  }

  return (
    <a
      href={REGISTER_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} border-ember bg-ember text-parchment hover:bg-pine hover:border-pine`}
    >
      {label}
    </a>
  );
}
