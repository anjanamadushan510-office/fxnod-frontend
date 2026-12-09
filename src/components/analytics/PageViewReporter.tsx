"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

import { env } from "@/lib/env";
import { getAccessToken } from "@/services/authToken";
import type { PageViewBatch, PageViewIn } from "@/services/api/model";
import { useAuthStore } from "@/stores/authStore";

/**
 * Tells FXNOD which pages a signed-in user opens and how long each stays
 * visible, for the account's activity record in the admin console (see
 * fxnod-backend docs/RUNBOOK-activity-summaries.md; stated in the privacy
 * policy). Nothing is sent for a visitor who is not signed in.
 *
 * Only the pathname is sent, never the query string, and the server reduces
 * it further to a route. Time counts only while the tab is visible: hiding
 * the tab ends the view and showing it again starts a new one, so a view is
 * never lost to a tab that is closed while in the background.
 *
 * Sent with fetch `keepalive` rather than the generated Axios client: the
 * last batch goes out as the page is being closed, and only a keepalive
 * request survives that. The body is typed from the generated models.
 */

const ENDPOINT = "/api/v1/users/me/page-views";
const MAX_BATCH = 20;
/** Views shorter than this are a redirect or a bounce, not a visit. */
const MIN_SECONDS = 1;

interface OpenView {
  id: string;
  path: string;
  enteredAt: Date;
  visibleSince: number;
}

function newId(): string {
  return crypto.randomUUID();
}

/** The views of one tab: the one open now, and those waiting to be sent. */
function createTracker() {
  let open: OpenView | null = null;
  let queue: PageViewIn[] = [];

  return {
    start(path: string) {
      open = { id: newId(), path, enteredAt: new Date(), visibleSince: performance.now() };
    },
    isOpen() {
      return open !== null;
    },
    close() {
      const view = open;
      open = null;
      if (!view) return;
      const seconds = Math.round((performance.now() - view.visibleSince) / 1000);
      if (seconds < MIN_SECONDS) return;
      queue.push({ id: view.id, path: view.path, entered_at: view.enteredAt.toISOString(), seconds });
    },
    reset() {
      open = null;
      queue = [];
    },
    flush() {
      const token = getAccessToken();
      if (!token) {
        queue = [];
        return;
      }
      while (queue.length > 0) {
        const body: PageViewBatch = { views: queue.splice(0, MAX_BATCH) };
        // A failed report is dropped, not retried: this is a record of use,
        // not something the user is waiting on.
        fetch(`${env.apiUrl}${ENDPOINT}`, {
          method: "POST",
          keepalive: true,
          credentials: "omit",
          headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
          body: JSON.stringify(body),
        }).catch(() => undefined);
      }
    },
  };
}

export function PageViewReporter() {
  const pathname = usePathname();
  const signedIn = useAuthStore((s) => s.status === "authenticated");
  const [tracker] = useState(createTracker);

  // A new page: end the last view, report it, begin the next.
  useEffect(() => {
    if (!signedIn) {
      tracker.reset();
      return;
    }
    tracker.close();
    tracker.flush();
    if (document.visibilityState === "visible") tracker.start(pathname);
  }, [pathname, signedIn, tracker]);

  // Hidden or closed: end the view and send it now, while the page can.
  useEffect(() => {
    if (!signedIn) return;
    const onVisibility = () => {
      if (document.visibilityState === "hidden") {
        tracker.close();
        tracker.flush();
      } else if (!tracker.isOpen()) {
        tracker.start(window.location.pathname);
      }
    };
    const onPageHide = () => {
      tracker.close();
      tracker.flush();
    };
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pagehide", onPageHide);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pagehide", onPageHide);
    };
  }, [signedIn, tracker]);

  return null;
}
