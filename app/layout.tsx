import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { Navigation } from "@/components/Navigation";
import "../styles/globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Portfolio — UI/UX Designer",
    template: "%s — Portfolio",
  },
  description:
    "Personal portfolio of a UI/UX designer. Selected interface and product work, arranged as an editorial index.",
};

export const viewport: Viewport = {
  themeColor: "#efece6",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={geist.variable}>
      <body>
        <a className="skip" href="#content">
          Skip to content
        </a>
        <Navigation />
        <div id="content">{children}</div>
      </body>
    </html>
  );
}
