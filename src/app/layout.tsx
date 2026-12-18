import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Jadilah Algoritma — Be The Algorithm",
  description:
    "Game simulasi sistem rekomendasi media sosial. Jaga pengguna tetap scrolling dari pukul 21.00 sampai pagi demi Ad Revenue!",
  keywords: ["game", "algoritma", "media sosial", "simulasi", "rabbit hole"],
  openGraph: {
    title: "Jadilah Algoritma — Be The Algorithm",
    description:
      "Kamu adalah algoritmanya. Jaga satu pengguna tetap scrolling semalaman demi Ad Revenue — tanpa membuatnya bosan, emosi, atau ketiduran.",
    type: "website",
    locale: "id_ID",
  },
  twitter: {
    card: "summary",
    title: "Jadilah Algoritma — Be The Algorithm",
    description:
      "Game satire ekonomi perhatian: kendalikan feed, picu Rabbit Hole, cetak Ad Revenue.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#020617",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${spaceGrotesk.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-950 text-slate-100">
        {children}
      </body>
    </html>
  );
}
