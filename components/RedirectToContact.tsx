"use client";

import { useEffect } from "react";
import { OWNER_CONTACT_URL } from "@/config/types";

/** Client-side redirect for static export (GitHub Pages has no server redirects). */
export function RedirectToContact() {
  useEffect(() => {
    window.location.href = OWNER_CONTACT_URL;
  }, []);
  return (
    <div className="flex min-h-[40vh] items-center justify-center text-gray-600">
      Redirecting…
    </div>
  );
}
