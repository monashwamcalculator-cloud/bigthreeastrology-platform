import { Metadata } from "next";
import { SaturnReturnCalculator } from "@/components/saturn-return-calculator";
import { buildMetadata } from "@/lib/seo";
import { ToolSections } from "@/components/tool-guide";
import { ToolPageHeader } from "@/components/tool-page-header";

export const metadata: Metadata = buildMetadata({
  title: "Saturn Return Calculator — When Is My Saturn Return?",
  description: "When is my Saturn return? Enter your birth date to find your 1st, 2nd and 3rd Saturn return dates and ages (around 29, 58 and 87). Free — no sign-up needed.",
  path: "/tools/saturn-return"
});

export default function SaturnReturnPage() {
  return (
    <div className="py-6 space-y-6">
      <ToolPageHeader slug="saturn-return" title="Saturn Return Calculator — Ages 29, 58 & 87 Milestones" intro="Wondering when your Saturn return is? Calculate your first and second Saturn Return dates and understand the life restructuring, career and maturity lessons each return brings." />
      <SaturnReturnCalculator />
      <ToolSections slug="saturn-return" />
    </div>
  );
}
