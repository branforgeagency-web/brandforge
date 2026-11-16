import type { Metadata } from "next";
import ServiceLandingPage from "@/src/views/ServiceLandingPage";

export const metadata: Metadata = {
  title: "Video Production Company in Coimbatore | BrandForge",
  description: "Need a video production company in Coimbatore? BrandForge creates corporate films, ads, and reels that win trust and leads. Get a free video consultation.",
  alternates: {
    canonical: "https://www.brandforgeagency.in/video-production-editing-company-coimbatore",
  },
  openGraph: {
    title: "Video Production Company in Coimbatore | BrandForge",
    description: "Need a video production company in Coimbatore? BrandForge creates corporate films, ads, and reels that win trust and leads. Get a free video consultation.",
    url: "https://www.brandforgeagency.in/video-production-editing-company-coimbatore",
  },
};

export default function Page() {
  return <ServiceLandingPage slug="commercial-video" />;
}
