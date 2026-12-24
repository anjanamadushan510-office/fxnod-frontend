import type { Metadata } from "next";
import { LocalGuidePage, localGuideMetadata } from "@/components/guides/LocalGuidePages";

interface Props {
  params: { slug: string };
}

export function generateMetadata({ params }: Props): Metadata {
  return localGuideMetadata("ha", params.slug);
}

/** One guide in Hausa. */
export default function Page({ params }: Props) {
  return <LocalGuidePage locale="ha" slug={params.slug} />;
}
