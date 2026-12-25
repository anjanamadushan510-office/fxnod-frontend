"use client";

import type { Route } from "next";
import { useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import {
  derivExchangeAppCode,
  derivExchangeCode,
  derivReportConnectFailure,
  getDerivListAppsQueryKey,
  useDerivLink,
} from "@/services/api/endpoints/trading/trading";
import { derivStatusKey } from "@/hooks/useDerivStatus";
import { derivApi, type DerivAccount } from "@/services/tradingApi";
import { trackDerivConnectFailed } from "@/lib/analytics";
import { derivCallbackFailure } from "@/lib/derivCallback";
import { safeInternalPath } from "@/lib/safePath";
import { useStartDerivOAuth } from "@/hooks/useStartDerivOAuth";

/** sessionStorage key written by whoever calls derivApi.authorize() before redirect. */
export const DERIV_STATE_KEY = "deriv_link_state";
/** sessionStorage key holding the in-app path to return to after linking. */
export const DERIV_RETURN_TO_KEY = "deriv_return_to";
/**
 * sessionStorage key naming the Bot Forge app being approved. Absent for the
 * Trade Pilot link. Stored beside the PKCE verifier so a callback can only ever be
 * exchanged against the app it was started for.
 */
export const DERIV_APP_KEY = "deriv_app_key";
const PKCE_VERIFIER_KEY = "pkce_code_verifier";

type Phase =
  | { name: "loading" }
  | { name: "error"; message: string; title?: string; reason?: string }
  | { name: "mobile_handoff"; appUrl: string }
  | {
      name: "pick";
      accounts: DerivAccount[];
      /** The account being traded right now, if any — offered as the one to keep. */
      currentAccountId: string | undefined;
    }
  | { name: "linking" }
  | { name: "done"; title: string; body: React.ReactNode };

/** Removes everything a round-trip left in sessionStorage. */
function clearOAuthSession() {
  for (const key of [DERIV_STATE_KEY, DERIV_APP_KEY, PKCE_VERIFIER_KEY, DERIV_RETURN_TO_KEY]) {
    sessionStorage.removeItem(key);
  }
}

function errorDetail(e: unknown): string | undefined {
  return (e as { response?: { data?: { detail?: string } } })?.response?.data?.detail;
}

/**
 * Leaves a trace of an attempt that ended here. Nothing else does: without a
 * code there is no exchange request for the server to see.
 */
function reportFailure(reason: string, description?: string, appKey?: string | null) {
  trackDerivConnectFailed(reason);
  // The page has already told the user; a report that fails changes nothing for them.
  derivReportConnectFailure({ reason, description, app_key: appKey || undefined }).catch(() => undefined);
}

export function CallbackInner() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const queryClient = useQueryClient();
  const linkMutation = useDerivLink();
  const [phase, setPhase] = useState<Phase>({ name: "loading" });
  // Capture state once on mount — don't re-read on every render.
  const oauthStateRef = useRef<string | null>(null);
  const { restart, redirecting } = useStartDerivOAuth();

  useEffect(() => {
    oauthStateRef.current = sessionStorage.getItem(DERIV_STATE_KEY);
    const codeVerifier = sessionStorage.getItem(PKCE_VERIFIER_KEY);
    const appKey = sessionStorage.getItem(DERIV_APP_KEY);
    const code = searchParams.get("code");
    const stateParam = searchParams.get("state");
    const errorParam = searchParams.get("error");

    if (!oauthStateRef.current || !codeVerifier) {
      if ((code || errorParam) && stateParam) {
        // This OAuth authorization was initiated by the mobile app (which stores PKCE in Keystore,
        // not in the web browser's sessionStorage). Redirect to the app via custom scheme.
        const query = new URLSearchParams();
        if (code) query.set("code", code);
        if (stateParam) query.set("state", stateParam);
        if (errorParam) query.set("error", errorParam);
        const appUrl = `fxnod://deriv/callback?${query.toString()}`;
        setPhase({
          name: "mobile_handoff",
          appUrl,
        });
        window.location.href = appUrl;
        return;
      }

      reportFailure("session_missing");
      setPhase({
        name: "error",
        message:
          "OAuth session expired or not found. Please start the account linking process again.",
      });
      return;
    }
    const failure = derivCallbackFailure(searchParams, oauthStateRef.current);
    if (failure || !code) {
      if (failure) {
        reportFailure(failure.reason, failure.description, appKey);
        setPhase({ name: "error", title: failure.title, message: failure.message, reason: failure.reason });
      }
      return;
    }
    const redirectUri = window.location.origin + "/deriv/callback";

    if (appKey) {
      // One-time approval of a Bot Forge app: nothing to pick, the account the
      // bot trades is already selected. Back to the bot the user was starting.
      const returnTo = safeReturnPath(sessionStorage.getItem(DERIV_RETURN_TO_KEY));
      derivExchangeAppCode(appKey, { code, code_verifier: codeVerifier, redirect_uri: redirectUri })
        .then(async () => {
          clearOAuthSession();
          await queryClient.invalidateQueries({ queryKey: getDerivListAppsQueryKey() });
          setPhase({
            name: "done",
            title: "Bot approved",
            body: "Deriv has approved this bot. Press Start to run it. Redirecting…",
          });
          setTimeout(() => router.push(returnTo), 1500);
        })
        .catch((e) => {
          clearOAuthSession();
          setPhase({
            name: "error",
            message: errorDetail(e) ?? "Deriv approval failed. Please try again.",
          });
        });
      return;
    }

    // Check whether the user already has a linked account.
    derivApi
      .status()
      .then((status) =>
        derivExchangeCode({
          code,
          code_verifier: codeVerifier,
          state: oauthStateRef.current ?? "",
          redirect_uri: redirectUri,
        }).then(({ accounts }) => {
          if (accounts.length === 0) {
            setPhase({ name: "error", message: "No accounts found in your Deriv profile." });
            return;
          }
          setPhase({
            name: "pick",
            accounts,
            currentAccountId: status.linked ? status.deriv_account_id : undefined,
          });
        }),
      )
      .catch((e) => {
        setPhase({
          name: "error",
          message: errorDetail(e) ?? "Failed to exchange authorization code.",
        });
      });
  }, [searchParams, queryClient, router]);

  /**
   * Finish without changing which account is traded.
   *
   * Connecting a second Deriv login used to disconnect the first, so the
   * picker could only ever be a replacement. It is not any more: the new login
   * is already stored and switchable, and someone adding one should not be
   * made to move their trading onto it to get out of this page.
   */
  function handleKeepCurrent() {
    const returnTo = safeReturnPath(sessionStorage.getItem(DERIV_RETURN_TO_KEY));
    clearOAuthSession();
    void queryClient.invalidateQueries({ queryKey: derivStatusKey });
    setPhase({
      name: "done",
      title: "Deriv account added",
      body: "It is now listed in Connected Accounts. Choose an account when you trade or start a bot. Redirecting…",
    });
    setTimeout(() => router.push(returnTo), 1800);
  }

  /** Back through Deriv for the same thing, returning to the same place. */
  function handleRetry() {
    void restart(
      safeReturnPath(sessionStorage.getItem(DERIV_RETURN_TO_KEY)),
      sessionStorage.getItem(DERIV_APP_KEY),
    );
  }

  async function handleSelect(account: DerivAccount) {
    if (phase.name !== "pick") return;
    setPhase({ name: "linking" });
    try {
      // The server stored every account at exchange time and reads the one
      // chosen here from that row — the request carries no token.
      await linkMutation.mutateAsync({ data: { deriv_account_id: account.account } });

      // Back into the tool the link was started from, else to Active Tools.
      const returnTo = safeReturnPath(sessionStorage.getItem(DERIV_RETURN_TO_KEY));
      clearOAuthSession();
      // Refresh the shared link-status cache so the TopBar control + the order
      // panels' trade gate flip to "linked" immediately.
      await queryClient.invalidateQueries({ queryKey: derivStatusKey });
      setPhase({
        name: "done",
        title: "Account linked",
        body: (
          <>
            <span className="font-mono font-semibold text-ink">{account.account}</span> is now
            your active trading account. Redirecting…
          </>
        ),
      });
      setTimeout(() => router.push(returnTo), 1800);
    } catch (e) {
      setPhase({
        name: "error",
        message: errorDetail(e) ?? "Failed to link account. Please try again.",
      });
    }
  }

  if (phase.name === "loading" || phase.name === "linking") {
    return (
      <PageShell>
        <LoadingCard label={phase.name === "linking" ? "Linking account…" : "Loading…"} />
      </PageShell>
    );
  }

  if (phase.name === "done") {
    return (
      <PageShell>
        <SuccessCard title={phase.title} body={phase.body} />
      </PageShell>
    );
  }

  if (phase.name === "mobile_handoff") {
    return (
      <PageShell>
        <MobileHandoffCard appUrl={phase.appUrl} />
      </PageShell>
    );
  }

  if (phase.name === "error") {
    return (
      <PageShell>
        <ErrorCard
          title={phase.title}
          message={phase.message}
          reason={phase.reason}
          onRetry={handleRetry}
          retrying={redirecting}
        />
      </PageShell>
    );
  }

  // pick phase
  return (
    <PageShell>
      <PickerCard
        accounts={phase.accounts}
        currentAccountId={phase.currentAccountId}
        onSelect={handleSelect}
        onKeepCurrent={handleKeepCurrent}
      />
    </PageShell>
  );
}

/** Where a finished link lands unless it was started from inside a tool. */
const AFTER_LINK_PATH = "/subscriptions";

/** Pages that belong to a tool; a link started there goes back to them. */
const TOOL_PREFIXES = ["/dbot", "/autohub", "/options"] as const;

function isToolPath(path: string): boolean {
  const pathname = path.split(/[?#]/, 1)[0];
  return TOOL_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
}

/**
 * Where to go once the link is done.
 *
 * Someone who linked from inside a tool (a bot's setup, Trade Pilot) goes
 * back to it, mid-task. Anyone else (Connected Accounts, Home, the top bar)
 * goes to Active Tools: of the users who linked Deriv, few went on to start
 * anything, and the page they were returned to offered nothing to start.
 *
 * The stored path is only accepted as a same-origin in-app path, and never
 * the callback page itself.
 */
function safeReturnPath(raw: string | null): Route {
  const path = safeInternalPath(raw);
  if (!path || path.startsWith("/deriv/callback") || !isToolPath(path)) {
    return AFTER_LINK_PATH as Route;
  }
  return path as Route;
}

// ─── Layout shell ────────────────────────────────────────────────────────────

function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-bg px-4 py-12">
      <div className="w-full max-w-sm">{children}</div>
    </div>
  );
}

// ─── Cards ───────────────────────────────────────────────────────────────────

function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-2xl bg-surface shadow-card p-6 flex flex-col gap-5">
      {children}
    </div>
  );
}

function LoadingCard({ label }: { label: string }) {
  return (
    <Card>
      <div className="flex items-center gap-3">
        <div className="h-5 w-5 animate-spin rounded-full border-2 border-line border-t-gold flex-shrink-0" />
        <span className="text-[14px] font-medium text-ink-2">{label}</span>
      </div>
    </Card>
  );
}

function ErrorCard({
  title = "Something went wrong",
  message,
  reason,
  onRetry,
  retrying,
}: {
  title?: string;
  message: string;
  reason?: string;
  onRetry: () => void;
  retrying: boolean;
}) {
  const isMismatch = message.includes("Sign in to Deriv with the account");
  return (
    <Card>
      <div className="flex flex-col gap-3">
        <h1 className="text-[17px] font-bold text-ink">
          {isMismatch ? "Different Deriv account detected" : title}
        </h1>
        <p className="text-[13px] leading-relaxed text-ink-3">
          {isMismatch
            ? "Your browser is signed in with a different Deriv account. Please switch to the matching Deriv account in your browser, or select that account on FXNod."
            : message}
        </p>
        {reason && <p className="break-all font-mono text-[11px] text-ink-3">Reason: {reason}</p>}
        <button
          type="button"
          onClick={onRetry}
          disabled={retrying}
          className="mt-1 inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-action px-4 text-sm font-medium text-action-ink disabled:opacity-50 coarse:min-h-12"
        >
          {retrying ? "Opening Deriv…" : "Try again"}
        </button>
        <a
          href="/home"
          className="inline-flex min-h-11 items-center justify-center text-[13px] font-semibold text-gold-3 transition-colors hover:text-gold"
        >
          Back to FXNOD
        </a>
      </div>
    </Card>
  );
}

function MobileHandoffCard({ appUrl }: { appUrl: string }) {
  return (
    <Card>
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-2.5">
          <div className="h-5 w-5 animate-spin rounded-full border-2 border-line border-t-gold flex-shrink-0" />
          <h1 className="text-[17px] font-bold text-ink">Returning to FXNod App</h1>
        </div>
        <p className="text-[13px] leading-relaxed text-ink-3">
          Deriv authorization complete. Opening the FXNod app to finish connecting…
        </p>
        <a
          href={appUrl}
          className="mt-2 inline-flex items-center justify-center rounded-xl bg-gold py-2.5 px-4 text-[13.5px] font-bold text-bg transition-opacity hover:opacity-90 text-center"
        >
          Open FXNod App
        </a>
      </div>
    </Card>
  );
}

function SuccessCard({ title, body }: { title: string; body: React.ReactNode }) {
  return (
    <Card>
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#e8f5ec] text-[#2d7a46] text-[16px] font-bold">
            ✓
          </span>
          <h1 className="text-[17px] font-bold text-ink">{title}</h1>
        </div>
        <p className="text-[13px] text-ink-3">{body}</p>
      </div>
    </Card>
  );
}

function PickerCard({
  accounts,
  currentAccountId,
  onSelect,
  onKeepCurrent,
}: {
  accounts: DerivAccount[];
  currentAccountId: string | undefined;
  onSelect: (account: DerivAccount) => void;
  onKeepCurrent: () => void;
}) {
  return (
    <Card>
      <div className="flex flex-col gap-1">
        <h1 className="text-[18px] font-bold text-ink">Choose an account to trade</h1>
        <p className="text-[13px] text-ink-3">
          Deriv has connected every account on this login. Pick the one to trade.
        </p>
      </div>

      {currentAccountId && (
        <div className="rounded-lg border border-[var(--gold-soft)] bg-gold-soft px-3.5 py-2.5 text-[12px] leading-relaxed text-[var(--ink-2)]">
          You are trading <span className="font-semibold text-ink">{currentAccountId}</span>{" "}
          right now. Choosing one below moves your trading to it — the accounts you
          already connected stay connected either way.
        </div>
      )}

      <ul className="flex flex-col gap-2" role="listbox" aria-label="Deriv accounts">
        {accounts.map((account) => (
          <AccountRow
            key={account.account}
            account={account}
            onSelect={onSelect}
          />
        ))}
      </ul>

      {currentAccountId && (
        <button
          type="button"
          onClick={onKeepCurrent}
          className="w-full py-2.5 px-4 rounded-xl border border-line bg-surface/50 text-[13px] font-medium text-ink-2 hover:text-ink hover:border-zinc-500 transition-all flex items-center justify-center gap-2"
        >
          <span>Keep trading {currentAccountId}</span>
          <span className="text-ink-3">→</span>
        </button>
      )}

      <p className="text-[11px] text-ink-3 leading-relaxed">
        Choose the account for each trade or bot run in that tool. Connected Accounts
        shows your linked accounts and balances. Demo accounts trade with virtual funds.
      </p>
    </Card>
  );
}

function AccountRow({
  account,
  onSelect,
}: {
  account: DerivAccount;
  onSelect: (account: DerivAccount) => void;
}) {
  return (
    <li role="option">
      <button
        type="button"
        onClick={() => onSelect(account)}
        className="group w-full rounded-xl border border-line bg-surface-2 px-4 py-3 text-left transition-all duration-150 hover:border-gold hover:bg-gold-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/40"
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex flex-col gap-0.5 min-w-0">
            <span className="font-mono text-[14px] font-semibold text-ink truncate">
              {account.account}
            </span>
            <span className="text-[12px] text-ink-3">
              {account.currency}
              {account.isVirtual ? " · Virtual funds" : ""}
            </span>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            {account.isVirtual ? (
              <DemoBadge />
            ) : (
              <RealBadge currency={account.currency} />
            )}
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4 text-ink-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-gold"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m9 6 6 6-6 6" />
            </svg>
          </div>
        </div>
      </button>
    </li>
  );
}

	export function DemoBadge() {
	  return (
	    <span className="inline-flex items-center rounded-full bg-[#fef3c7] px-2 py-0.5 text-[11px] font-bold tracking-wide text-[#92400e] border border-[#fcd34d]/60">
	      DEMO
	    </span>
	  );
	}

	export function RealBadge({ currency }: { currency: string }) {
	  return (
	    <span className="inline-flex items-center rounded-full bg-[#e8f5ec] px-2 py-0.5 text-[11px] font-bold tracking-wide text-[#2d7a46] border border-[#86efac]/60">
	      REAL · {currency}
	    </span>
	  );
	}
