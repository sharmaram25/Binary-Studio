import { Geist } from "next/font/google";
import localFont from "next/font/local";

export const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

/*
 * Archivo at 110% width, weights 600 to 700, Latin only: 19 KB instead of 90 KB
 * for the full variable font. SIL Open Font License, see src/assets/fonts/OFL.txt.
 */
export const archivo = localFont({
  src: "../assets/fonts/archivo-display.woff2",
  variable: "--font-archivo",
  weight: "600 700",
  display: "swap",
});
