import { LocalGuideIndex, localIndexMetadata } from "@/components/guides/LocalGuidePages";

export const metadata = localIndexMetadata("ha");

/** The guides written in Hausa. */
export default function Page() {
  return <LocalGuideIndex locale="ha" />;
}
