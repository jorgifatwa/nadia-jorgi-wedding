import type { Metadata, Viewport } from "next";

// Installable on its own ("Tambahkan ke Layar Utama"): opened from the Home Screen it runs without the browser's bars,
// which is how the desk and the kiosk go full screen on iPhone (Safari there has no full screen for pages)
export const metadata: Metadata = {
  title: "Penerima Tamu · Nadia & Jorgi",
  robots: { index: false, follow: false },
  manifest: "/checkin.webmanifest",
  appleWebApp: { capable: true, title: "Check-in", statusBarStyle: "black-translucent" },
};

// The desk page is used on phones held by the committee: light bars, no zoom on the PIN / search fields
export const viewport: Viewport = {
  themeColor: "#f6f3ee",
  maximumScale: 1,
};

export default function CheckinLayout({ children }: { children: React.ReactNode }) {
  return children;
}
