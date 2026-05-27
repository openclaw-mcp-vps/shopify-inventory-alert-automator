import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shopify Inventory Alert Automator",
  description: "Auto-reorder inventory before stockouts kill sales. Monitor Shopify inventory levels and automatically create purchase orders or send alerts."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="eaa07ce2-eb97-4b83-87bb-5ebbe20e23ac"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
