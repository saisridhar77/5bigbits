import "./globals.css";
import { Bricolage_Grotesque, Instrument_Serif, JetBrains_Mono } from "next/font/google";

const sans = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-sans", weight: ["400", "600", "800"] });
const serif = Instrument_Serif({ subsets: ["latin"], variable: "--font-serif", weight: "400", style: ["normal", "italic"] });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", weight: ["400", "600"] });

export const metadata = {
  title: "5bigbits | Web design, writing and video from BITS Goa",
  description: "5bigbits is a freelance studio from BITS Goa. Web design, content writing and video editing for small businesses and startups.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable} ${mono.variable}`}>
      <body className="grain">{children}</body>
    </html>
  );
}
