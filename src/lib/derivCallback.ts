/**
 * Why Deriv's redirect back to us cannot be turned into a connection.
 *
 * Kept apart from the page so the rules can be tested without a browser. The
 * page used to give every one of these the same sentence, and nothing recorded
 * which it was.
 */
export interface DerivCallbackFailure {
  /** Deriv's `error` code, or ours when Deriv sent none. */
  reason: string;
  /** Deriv's `error_description`: for our log only, never for the page. */
  description?: string;
  title: string;
  message: string;
}

const REASON = /^[a-z][a-z0-9_]{0,63}$/;
const MAX_DESCRIPTION = 300;

/**
 * Returns null when there is a code that belongs to this tab's attempt.
 *
 * `error_description` is text from the address bar, which anyone can write
 * into a link, so it is not shown. The code is shown only in the fixed shape
 * OAuth codes have.
 */
export function derivCallbackFailure(
  params: { get(name: string): string | null },
  expectedState: string,
): DerivCallbackFailure | null {
  const error = params.get("error");
  if (error) {
    const description = params.get("error_description")?.slice(0, MAX_DESCRIPTION) || undefined;
    return {
      reason: REASON.test(error) ? error : "unrecognised_error",
      description,
      title: "Deriv did not approve the connection",
      message:
        "Deriv sent you back without connecting your account. If you pressed Cancel, try again and choose Allow. If you did not, sign in at deriv.com to check your account there, or ask Deriv support why it cannot be connected to an app.",
    };
  }
  if (!params.get("code")) {
    return {
      reason: "missing_code",
      title: "Deriv did not finish the connection",
      message: "Deriv sent you back without an approval, and gave no reason. Please try again.",
    };
  }
  if (params.get("state") !== expectedState) {
    return {
      reason: "state_mismatch",
      title: "This connection attempt is out of date",
      message:
        "This page belongs to an earlier attempt, often after going back or connecting in two tabs. Please start again.",
    };
  }
  return null;
}
