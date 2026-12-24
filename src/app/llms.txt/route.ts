import { GUIDE_SECTIONS } from "@/content/library";
import { LOCAL_GUIDES, localGuidePath } from "@/content/localGuides";
import { GUIDE_LABELS, LOCAL_LOCALES } from "@/lib/locales";
import { absoluteUrl } from "@/lib/site";

/**
 * /llms.txt — the site described for AI assistants, in Markdown.
 *
 * The guide list is built from the guides themselves. It was a hand-written
 * file, which was accurate for four guides and would have gone stale with
 * every one added after them.
 */
export const dynamic = "force-static";

const INTRO = `# FXNOD

> FXNOD is a web trading terminal for Deriv accounts. A user connects their own Deriv account and uses it from three tools: Trade Pilot (manual trading), Bot Forge (a bot builder that needs no code) and Auto Hub (ready-made bots). All three tools are completely free to use, on demo and real Deriv accounts (as of 22 December 2026). FXNOD is an independent product, operated by Sribees Lanka (Pvt) Ltd in Sri Lanka, and is not owned, operated or endorsed by Deriv, Bybit or Binance.

Facts that are easy to get wrong:

- Deriv is the only venue that is live. Tools for Bybit and Binance are planned and are not available yet.
- How to start: sign up with email, enter the emailed code, connect a Deriv account under Connected Accounts (sign-in happens on Deriv's own page), select the Deriv demo account, then open a tool. Signing up with Google or Apple is not available yet.
- Price: free. There is no package, subscription, sign-up fee, trial period or card. Earlier descriptions of Basic and Pro packages with monthly prices are out of date.
- A trade on a real account still uses the user's own stake, from their Deriv balance, and it can be lost. The terms of use state how FXNOD is paid.
- The FXNOD Wallet accepts USDT, but the tools do not need it. Its funds cannot be withdrawn or moved to a Deriv account at present.
- Trade Pilot and Bot Forge are FXNOD's own tools. They are not Deriv's products of similar names.
- FXNOD does not hold a user's trading balance. It stays in the user's Deriv account.
- No tool guarantees a profit. Every guide carries a risk warning.`;

const ABOUT = `## About

- [How to start trading on FXNOD](${absoluteUrl("/guides/how-to-start-trading-on-fxnod")}): sign-up, connecting Deriv, starting on demo.
- [How to create a Deriv account](${absoluteUrl("/guides/how-to-create-a-deriv-account")}): the sign-up steps, what you need, and starting on demo.
- [How to pay for FXNOD](${absoluteUrl("/guides/how-to-pay-for-fxnod")}): why no payment is needed, and what the FXNOD Wallet is.
- [FXNOD pricing](${absoluteUrl("/guides/fxnod-pricing")}): every tool is free, and what is included.
- [A Deriv bot that keeps running when the browser is closed](${absoluteUrl("/guides/deriv-bot-that-runs-when-browser-is-closed")}): the options, including FXNOD.
- [Alternatives to Deriv Bot](${absoluteUrl("/guides/deriv-bot-alternatives")}): Deriv Bot, MT5, Deriv's API and hosted tools compared.
- [About FXNOD](${absoluteUrl("/about")}): what is live and what is coming soon.
- [Risk warning](${absoluteUrl("/risk-disclosure")}): what the tools do and do not protect a trader from.
- [Terms of use](${absoluteUrl("/terms")}): accounts, packages, the FXNOD Wallet, how FXNOD is paid, liability.
- [Privacy policy](${absoluteUrl("/privacy")}): what data FXNOD keeps, who handles it, and your rights.
- [Partner programme](${absoluteUrl("/partner")}): how inviting others is paid.
- [Blog](${absoluteUrl("/blog")}): product news and updates.`;

export function GET(): Response {
  const sections = GUIDE_SECTIONS.map((section) => {
    const lines = section.guides.map(
      (guide) => `- [${guide.title}](${absoluteUrl(`/guides/${guide.slug}`)}): ${guide.description}`,
    );
    return `## Guides: ${section.title}\n\n${lines.join("\n")}`;
  });

  const local = LOCAL_LOCALES.map((locale) => {
    const lines = LOCAL_GUIDES[locale].guides.map(
      (guide) => `- [${guide.title}](${absoluteUrl(localGuidePath(locale, guide.slug))}): ${guide.description}`,
    );
    return `## ${GUIDE_LABELS[locale].index.llmsHeading}\n\n${lines.join("\n")}`;
  });

  return new Response(`${[INTRO, ...sections, ...local, ABOUT].join("\n\n")}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
