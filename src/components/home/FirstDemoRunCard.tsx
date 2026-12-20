"use client";

import type { Route } from "next";
import Link from "next/link";
import { ArrowRight, PlayCircle } from "lucide-react";
import { useAuthStore } from "@/stores/authStore";
import { useDerivStatus } from "@/hooks/useDerivStatus";
import { trackFirstRunCard } from "@/lib/analytics";
import {
  getListAutoHubRunsQueryKey,
  useListAutoHubRuns,
} from "@/services/api/endpoints/auto-hub/auto-hub";
import {
  getListBotRunsQueryKey,
  useListBotRuns,
} from "@/services/api/endpoints/bots/bots";

/**
 * The bot a first-time user is pointed at. It enters on every tick, so the run
 * shows trades within seconds, and its smallest plan has a $20 stop loss.
 */
export const FIRST_RUN_BOT_ID = "even_keel";
export const FIRST_RUN_PARAM = "first_run";

const ANY_RUN = { state: "all", limit: 1 } as const;

/**
 * "Run your first demo bot", for a user whose Deriv demo account is connected
 * and who has never started a run in either tool.
 *
 * Users who run a demo bot are the ones who come back (retention read,
 * 2026-12-20). This sends them to one bot with the market and smallest plan
 * already filled in; they still read the setup and press Start themselves.
 * Nothing is started from here.
 */
export function FirstDemoRunCard() {
  const userId = useAuthStore((state) => state.user?.id);
  const deriv = useDerivStatus();
  const enabled = !!userId && deriv.linked && deriv.isVirtual;
  const dbot = useListBotRuns(ANY_RUN, {
    query: { queryKey: [...getListBotRunsQueryKey(ANY_RUN), userId], enabled, staleTime: 60_000 },
  });
  const autohub = useListAutoHubRuns(ANY_RUN, {
    query: { queryKey: [...getListAutoHubRunsQueryKey(ANY_RUN), userId], enabled, staleTime: 60_000 },
  });

  if (!enabled || !dbot.isSuccess || !autohub.isSuccess) return null;
  if ((dbot.data.runs?.length ?? 0) > 0 || (autohub.data.runs?.length ?? 0) > 0) return null;

  const href = `/autohub/bots/${FIRST_RUN_BOT_ID}?${FIRST_RUN_PARAM}=1` as Route;
  return (
    <article className="flex flex-col gap-4 rounded-xl border border-action-line bg-surface p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
      <div className="flex items-start gap-3">
        <span className="shrink-0 rounded-xl border border-line bg-surface-2 p-2.5 text-gold">
          <PlayCircle size={20} />
        </span>
        <div>
          <h2 className="font-display text-base font-semibold text-ink">Run your first demo bot</h2>
          <p className="mt-1 text-sm leading-relaxed text-ink-2">
            Your Deriv demo account is connected. Start Even Keel on demo money and watch it trade in real time.
          </p>
        </div>
      </div>
      <Link
        href={href}
        onClick={() => trackFirstRunCard()}
        className="inline-flex min-h-11 w-full shrink-0 items-center justify-center gap-2 rounded-lg bg-action px-5 text-sm font-medium text-action-ink coarse:min-h-12 sm:w-auto"
      >
        Set up my demo run
        <ArrowRight size={16} />
      </Link>
    </article>
  );
}
