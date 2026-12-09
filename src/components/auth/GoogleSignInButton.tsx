"use client";

import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

import { useOauthLogin } from "@/services/api/endpoints/auth/auth";
import { setAccessToken } from "@/services/authToken";
import { useAuthStore } from "@/stores/authStore";
import { parseApiError } from "@/lib/apiError";
import { GOOGLE_CLIENT_ID, loadGoogleIdentity } from "@/lib/googleSignIn";
import { readReferralCode } from "@/lib/referral";

interface Props {
  /** Wording of Google's button: "Sign in with Google" or "Sign up with Google". */
  mode: "signin" | "signup";
  /** The session is open and the user is loaded. */
  onSignedIn: () => void;
  /** Google vouched for the address, and the account still wants its emailed 2FA code. */
  onSecondFactor: (pendingToken: string) => void;
}

/** GIS refuses a width outside 200 to 400 pixels. */
const MIN_WIDTH = 200;
const MAX_WIDTH = 400;

/**
 * Google's own sign-in button. Google hands back an ID token, which goes to
 * auth-service as it is; the server decides who it belongs to.
 *
 * The referral code from this visit goes with every call. The server applies
 * it only when the call creates an account, so a returning user keeps
 * whoever introduced them.
 */
export function GoogleSignInButton({ mode, onSignedIn, onSecondFactor }: Props) {
  const slot = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  const bootstrap = useAuthStore((s) => s.bootstrap);

  const oauth = useOauthLogin({
    mutation: {
      onSuccess: async (data) => {
        if ("requires_2fa" in data && data.requires_2fa) {
          onSecondFactor(data.pending_token);
          return;
        }
        if ("access_token" in data) {
          setAccessToken(data.access_token);
          await bootstrap();
          onSignedIn();
        }
      },
      onError: (err) => {
        toast.error(parseApiError(err, "Google sign-in failed. Please try again.").message);
      },
    },
  });

  // The latest handler, read when Google calls back: GIS keeps the callback
  // it was initialised with for the life of the page.
  const submit = useRef(oauth.mutate);
  submit.current = oauth.mutate;

  useEffect(() => {
    let cancelled = false;
    loadGoogleIdentity()
      .then((google) => {
        const el = slot.current;
        if (cancelled || !el) return;
        google.initialize({
          client_id: GOOGLE_CLIENT_ID,
          callback: ({ credential }) => {
            if (!credential) return;
            submit.current({
              provider: "google",
              data: { id_token: credential, referral_code: readReferralCode() },
            });
          },
          ux_mode: "popup",
          use_fedcm_for_button: true,
          context: mode === "signup" ? "signup" : "signin",
          itp_support: true,
        });
        const width = Math.round(
          Math.min(MAX_WIDTH, Math.max(MIN_WIDTH, el.getBoundingClientRect().width)),
        );
        google.renderButton(el, {
          type: "standard",
          theme: "filled_black",
          size: "large",
          shape: "pill",
          text: mode === "signup" ? "signup_with" : "signin_with",
          logo_alignment: "center",
          width,
        });
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, [mode]);

  if (failed) {
    return (
      <p className="text-center text-xs text-zinc-500">
        Google sign-in could not load. Check that nothing is blocking accounts.google.com, or use
        your email and password.
      </p>
    );
  }

  return (
    <div className="flex w-full flex-col items-center gap-2">
      {/* Light on purpose: the page is color-scheme dark and Google's frame is
          not, and Chrome paints an opaque white backdrop behind a frame whose
          scheme differs from its parent's. */}
      <div ref={slot} className="flex h-11 w-full justify-center" style={{ colorScheme: "light" }} />
      {oauth.isPending && <p className="text-xs text-zinc-500">Signing you in…</p>}
    </div>
  );
}
