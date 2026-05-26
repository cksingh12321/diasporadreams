import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { AdSlot } from "@/components/AdSlot";
import { organizationLd, websiteLd } from "@/lib/jsonld";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={[organizationLd(), websiteLd()]} />
      <Header />
      <div className="max-w-6xl mx-auto px-4 pt-4">
        <AdSlot size="leaderboard" />
      </div>
      <main className="max-w-6xl mx-auto px-4 py-8">{children}</main>
      <div className="max-w-6xl mx-auto px-4 pb-4">
        <AdSlot size="billboard" />
      </div>
      <Footer />
    </>
  );
}
