import { Metadata } from "next";
import { KundaliMilanCalculator } from "@/components/kundali-milan";
import { buildMetadata, absoluteUrl } from "@/lib/seo";
import { ToolSections } from "@/components/tool-guide";
import { ToolPageHeader } from "@/components/tool-page-header";

export const metadata: Metadata = buildMetadata({
  title: "Free Kundli Matching (Kundali Milan) by Date of Birth | 36 Guna Milan",
  description: "Check Kundli matching (Vedic Kundali Milan) for marriage: calculate the 36 Ashta Koota Guna Milan score from birth date, time and place — free and instant.",
  path: "/tools/kundali-milan"
});

export default function KundaliMilanPage() {
  const toolSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "BIGThreeAstrology Free Kundali Matching",
    applicationCategory: "LifestyleApplication",
    operatingSystem: "All",
    url: absoluteUrl("/tools/kundali-milan"),
    description: "Vedic Horoscope Kundali Matching calculator using Ashta Koota 36 Gunas system."
  };

  return (
    <div className="py-6 space-y-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolSchema) }} />
      
      <ToolPageHeader slug="kundali-milan" title="Free Vedic Kundali Matching" intro="Check authentic Horoscope Match (Patrika Milan) for marriage using exact Date of Birth, Time, and Birth Place." />

      <KundaliMilanCalculator />
      <ToolSections slug="kundali-milan" />

    </div>
  );
}
