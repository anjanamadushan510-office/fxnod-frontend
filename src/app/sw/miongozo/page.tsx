import { LocalGuideIndex, localIndexMetadata } from "@/components/guides/LocalGuidePages";

export const metadata = localIndexMetadata("sw");

/** The guides written in Swahili. */
export default function Page() {
  return <LocalGuideIndex locale="sw" />;
}
