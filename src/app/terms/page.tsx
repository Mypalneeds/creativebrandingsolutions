import { PolicyPage } from "@/components/PolicyPage";
import { POLICIES } from "@/lib/content";
import { meta } from "@/lib/seo";

export const metadata = meta(POLICIES.terms.title, POLICIES.terms.lead, "/terms/");

export default function Page() {
  return <PolicyPage path="/terms/" policy={POLICIES.terms} />;
}
