"use client";

import { useEffect } from "react";
import { captureAttribution } from "@/lib/waitlist/client";

// Remembers, for this browser tab only, the campaign tags and referring site a
// visitor arrived with, so a later waitlist sign-up can record its source.
export function AttributionCapture() {
  useEffect(() => {
    captureAttribution();
  }, []);
  return null;
}
