import localFont from "next/font/local";

// IBM Plex Sans and IBM Plex Sans Arabic were drawn as a pair, so English and Arabic
// share proportions and weight. Files are self-hosted (SIL OFL, see fonts/OFL.txt):
// the CSP allows fonts from 'self' only and the app makes no third-party requests.
export const plexSans = localFont({
  src: [
    { path: "./fonts/ibm-plex-sans-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/ibm-plex-sans-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/ibm-plex-sans-latin-600-normal.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-latin",
  display: "swap",
  fallback: ["system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
});

export const plexArabic = localFont({
  src: [
    { path: "./fonts/ibm-plex-sans-arabic-arabic-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/ibm-plex-sans-arabic-arabic-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/ibm-plex-sans-arabic-arabic-600-normal.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-arabic",
  display: "swap",
  // Only Arabic glyphs are in this file; Latin text in Arabic pages falls through to Plex Sans.
  preload: false,
  fallback: ["Segoe UI", "Tahoma", "system-ui", "sans-serif"],
});
