import "../styles/globals.css";
import { Bricolage_Grotesque, Hanken_Grotesk, DM_Mono } from "next/font/google";
import Layout from "../components/Layout";

// Display: Bricolage Grotesque, set narrow (wdth 85) with optical sizes. See design.md.
const display = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
  variable: "--font-display",
  display: "swap",
});

const sans = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const mono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export default function App({ Component, pageProps }) {
  return (
    <div className={`${display.variable} ${sans.variable} ${mono.variable} font-sans`}>
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </div>
  );
}
