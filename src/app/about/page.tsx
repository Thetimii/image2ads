import MarketingShell from "@/components/studio/MarketingShell";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/about",
  title: "About Image2Ad: AI Ads From Product Photos",
  description:
    "What Image2Ad does, how it turns a product photo into an ad, and who it is made for.",
});

export default function About() {
  return (
    <MarketingShell>
      <div className="max-w-4xl mx-auto">
        <Link
          href="/"
          className="text-blue-600 hover:text-blue-800 mb-8 inline-block"
        >
          ← Back to Home
        </Link>

        <h1 className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
          About Image2Ad
        </h1>

        <div className="prose prose-lg max-w-none">
          <p className="text-xl text-gray-700 mb-6">
            Image2Ad is an AI-powered platform that transforms ordinary
            product photos into finished advertisements.
          </p>

          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Our Mission
          </h2>
          <p className="text-gray-700 mb-6">
            We believe every business deserves professional-quality advertising,
            regardless of budget or design expertise. Our AI technology
            democratizes access to high-quality ad creation, helping businesses
            of all sizes compete in the digital marketplace.
          </p>

          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            How It Works
          </h2>
          <p className="text-gray-700 mb-6">
            Our advanced AI analyzes your product images, understands your brand
            style, and generates professional advertisements optimized for
            conversion across all major platforms including Facebook, Instagram,
            Google Ads, and more.
          </p>

          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Why Choose Us
          </h2>
          <ul className="text-gray-700 mb-6 space-y-2">
            <li>• A finished image in about a minute</li>
            <li>• 100% AI-powered - no human designers needed</li>
            <li>• Professional quality results every time</li>
            <li>• Multiple format support for all platforms</li>
            <li>• Brand-consistent designs</li>
            <li>• Cost-effective solution for businesses</li>
          </ul>
        </div>
      </div>
    </MarketingShell>
  );
}
