"use client";

import { useEffect, useState } from "react";
import { REGISTRATION_OPENS, REGISTRATION_OPENS_LABEL, EARLY_DEADLINE_LABEL } from "@/components/mancamp/brand";

// The line under the "Registration" title. Before registration opens it says so;
// from the opening date on, it invites men to register, with no one needing to change it.
export default function RegistrationSubtitle() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const opens = new Date(REGISTRATION_OPENS).getTime();
    const check = () => setIsOpen(Date.now() >= opens);
    check();
    const timer = window.setInterval(check, 60 * 1000);
    return () => window.clearInterval(timer);
  }, []);

  return isOpen ? (
    <>Registration for Man Camp 10 is open. Register by {EARLY_DEADLINE_LABEL} for the early rate.</>
  ) : (
    <>
      Registration for Man Camp 10 opens {REGISTRATION_OPENS_LABEL}. Here is what to expect when it does.
    </>
  );
}
