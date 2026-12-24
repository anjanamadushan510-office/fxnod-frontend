import type { Metadata } from "next";
import { LocalGuidePage, localGuideMetadata } from "@/components/guides/LocalGuidePages";

interface Props {
  params: { slug: string };
}

export function generateMetadata({ params }: Props): Metadata {
  return localGuideMetadata("sw", params.slug);
}

/** One guide in Swahili. */
export default function Page({ params }: Props) {
  return <LocalGuidePage locale="sw" slug={params.slug} />;
}
