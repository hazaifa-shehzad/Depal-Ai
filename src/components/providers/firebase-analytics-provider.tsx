"use client";

import { useEffect } from "react";
import { initializeFirebaseAnalytics } from "@/lib/firebase";

export function FirebaseAnalyticsProvider() {
  useEffect(() => {
    initializeFirebaseAnalytics().catch(() => undefined);
  }, []);

  return null;
}
