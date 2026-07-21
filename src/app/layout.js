import {
  Readex_Pro,
  IBM_Plex_Sans_Arabic,
  IBM_Plex_Mono,
  Instrument_Serif,
} from "next/font/google";
import "./globals.css";

const readex = Readex_Pro({
  variable: "--font-readex",
  subsets: ["arabic", "latin"],
  display: "swap",
});

const plexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-plex-ar",
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "600"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://zainoo.example"),
  title: "زينو | مبروك التخرج",
  description:
    "احتفالاً بتخرّج زين من الثانوية العامة — رحلة، ذكريات، وبداية جديدة.",
  openGraph: {
    type: "website",
    locale: "ar_AR",
    title: "زينو | مبروك التخرج",
    description: "احتفالاً بتخرّج زين من الثانوية العامة.",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport = {
  themeColor: "#f4f1ec",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${readex.variable} ${plexArabic.variable} ${plexMono.variable} ${instrument.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
