"use client";

import { reopenConsent } from "./consent-store";

export function ManageCookiesButton() {
  return (
    <button
      type="button"
      onClick={reopenConsent}
      className="cursor-pointer transition-colors hover:text-primary"
    >
      Gerir cookies
    </button>
  );
}
