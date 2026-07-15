import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { NewsletterPopup } from "@/components/NewsletterPopup";
import { RegionStrip } from "@/components/RegionStrip";
import { JsonLd } from "@/components/JsonLd";
import { organizationLd, websiteLd } from "@/lib/jsonld";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={[organizationLd(), websiteLd()]} />
      <Header />
      {/* Site-wide geographic wayfinding — a quiet sub-bar under the nav tabs. */}
      <div className="max-w-6xl mx-auto px-4 pt-4">
        <RegionStrip />
      </div>
      <main className="max-w-6xl mx-auto px-4 py-8">{children}</main>
      {/* The site-wide bottom ad band has been removed. At the publication's
          current traffic, display ads pay pennies and the empty placeholder
          read as unsold inventory. The AdSlot component is retained for when
          traffic grows enough to monetise; flip NEXT_PUBLIC_ADS_ENABLED and
          re-add the slot then. */}
      <Footer />
      <NewsletterPopup />
    </>
  );
}
