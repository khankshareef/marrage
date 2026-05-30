import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "K. Salman Khan weds Aysha | 13 June 2026",
  description: "Join us to celebrate the wedding of K. Salman Khan and Aysha on June 13, 2026. A beautiful journey begins.",
  openGraph: {
    title: "K. Salman Khan ❤️ Aysha | Wedding Invitation",
    description: "We joyfully invite you to share in our happiness on June 13, 2026.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
