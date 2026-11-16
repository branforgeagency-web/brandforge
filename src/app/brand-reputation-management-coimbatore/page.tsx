import type { Metadata } from "next";
import ServiceLandingPage from "@/src/views/ServiceLandingPage";

export const metadata: Metadata = {
  title: "Brand Reputation Management in Coimbatore | BrandForge",
  description: "Need a brand reputation management company in Coimbatore? BrandForge manages reviews and protects your name online. Get a free reputation audit today.",
  alternates: {
    canonical: "https://www.brandforgeagency.in/brand-reputation-management-coimbatore",
  },
  openGraph: {
    title: "Brand Reputation Management in Coimbatore | BrandForge",
    description: "Need a brand reputation management company in Coimbatore? BrandForge manages reviews and protects your name online. Get a free reputation audit today.",
    url: "https://www.brandforgeagency.in/brand-reputation-management-coimbatore",
  },
};

export default function Page() {
  return <ServiceLandingPage slug="reputation-shield" />;
}
