"use client";

import { ExternalLink } from "lucide-react";
import { trackGuideDerivSignup } from "@/lib/analytics";
import type { GuideLabels } from "@/lib/locales";

interface Props {
  /** FXNOD's partner link, or null while there is none: then nothing is shown. */
  url: string | null;
  text: NonNullable<GuideLabels["derivSignup"]>;
  slug: string;
  language: string;
}

/**
 * Offers a Deriv account to a reader who has none. The link is a
 * partner link, so it is marked `sponsored` for search engines.
 */
export function DerivSignupBox({ url, text, slug, language }: Props) {
  if (!url) return null;
  return (
    <section aria-labelledby="deriv-signup-heading" className="mt-6 rounded-2xl border border-line p-6 sm:p-8">
      <h2 id="deriv-signup-heading" className="font-display text-xl font-semibold text-white mb-2">
        {text.title}
      </h2>
      <p className="text-zinc-400 leading-relaxed mb-5">{text.text}</p>
      <a
        href={url}
        target="_blank"
        rel="sponsored noopener"
        onClick={() => trackGuideDerivSignup(slug, language)}
        className="inline-flex min-h-11 w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-accent px-6 text-sm font-semibold text-accent hover:text-white transition"
      >
        {text.button}
        <ExternalLink size={15} aria-hidden="true" />
      </a>
    </section>
  );
}
