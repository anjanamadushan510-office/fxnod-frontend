/**
 * Google sign-in through Google Identity Services (GIS).
 *
 * The browser asks Google for an ID token and hands it to auth-service
 * (`POST /api/v1/auth/oauth/google`), which checks Google's signature and that
 * the token was issued for this client before it trusts a word of it. Nothing
 * here is trusted: this file only fetches the token.
 *
 * GIS draws its own button in an iframe from accounts.google.com. Google no
 * longer supports a button of our own making, so the button looks like
 * Google's, not like the rest of the form.
 */

/**
 * OAuth client "FXNOD web sign-in", Google Cloud project `fxnod-web-signin`.
 * A client ID is public: Google shows it to anyone who opens the sign-in
 * window. The same client serves every environment; each site that may show
 * the button is listed among its authorised JavaScript origins there, and a
 * site that is not gets an error from Google, not a token.
 */
export const GOOGLE_CLIENT_ID =
  "1045960955970-cngr7pm1lmh433h90jnfn4qir3g8lbnl.apps.googleusercontent.com";

const GIS_SCRIPT = "https://accounts.google.com/gsi/client";

/**
 * What the Content-Security-Policy must allow for GIS, per Google's own list.
 * The script needs no entry: it is added by our code, which 'strict-dynamic'
 * covers, as with Analytics.
 */
export const GOOGLE_SIGN_IN_CSP = {
  connect: ["https://accounts.google.com/gsi/"],
  frame: ["https://accounts.google.com/gsi/"],
  style: ["https://accounts.google.com/gsi/style"],
};

/** The part of the GIS API this app calls. */
export interface GoogleIdentity {
  initialize(config: {
    client_id: string;
    callback: (response: { credential?: string }) => void;
    ux_mode?: "popup" | "redirect";
    use_fedcm_for_button?: boolean;
    context?: "signin" | "signup" | "use";
    itp_support?: boolean;
  }): void;
  renderButton(
    parent: HTMLElement,
    options: {
      type?: "standard" | "icon";
      theme?: "outline" | "filled_blue" | "filled_black";
      size?: "large" | "medium" | "small";
      text?: "signin_with" | "signup_with" | "continue_with" | "signin";
      shape?: "rectangular" | "pill" | "circle" | "square";
      logo_alignment?: "left" | "center";
      width?: number;
    },
  ): void;
}

declare global {
  interface Window {
    google?: { accounts?: { id?: GoogleIdentity } };
  }
}

let loading: Promise<GoogleIdentity> | null = null;

/** Load the GIS script once per page and resolve with its API. */
export function loadGoogleIdentity(): Promise<GoogleIdentity> {
  const ready = window.google?.accounts?.id;
  if (ready) return Promise.resolve(ready);
  if (loading) return loading;

  loading = new Promise<GoogleIdentity>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = GIS_SCRIPT;
    script.async = true;
    script.onload = () => {
      const api = window.google?.accounts?.id;
      if (api) resolve(api);
      else reject(new Error("Google sign-in did not load"));
    };
    script.onerror = () => reject(new Error("Google sign-in did not load"));
    document.head.appendChild(script);
  }).catch((err: unknown) => {
    // A blocked or failed load may succeed on the next visit to the page.
    loading = null;
    throw err;
  });
  return loading;
}
