import { PolicyPage } from "@/components/PolicyPage";
import { POLICIES } from "@/lib/content";
import { meta } from "@/lib/seo";

export const metadata = meta(POLICIES.privacy.title, POLICIES.privacy.lead, "/privacy/");

export default function Page() {
  return <PolicyPage path="/privacy/" policy={POLICIES.privacy} />;
}
