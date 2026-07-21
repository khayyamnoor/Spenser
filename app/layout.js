import "./globals.css";
import SmoothProvider from "@/components/providers/SmoothProvider";
import ScrollBeam from "@/components/ScrollBeam";
import Grain from "@/components/Grain";
import SceneBackground from "@/components/three/SceneBackground";

export const metadata = {
  title: "Lessismoore — Expert Email & SMS Marketing",
  description:
    "Boost your eCommerce sales with expert email & SMS marketing. Personalized, data-driven strategies that increase conversions, revenue, and customer loyalty.",
  metadataBase: new URL("https://lessismooreemail.com"),
  openGraph: {
    title: "Lessismoore — Expert Email & SMS Marketing",
    description:
      "Boost your eCommerce sales with expert email & SMS marketing.",
    type: "website",
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export const viewport = {
  themeColor: "#050607",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <SceneBackground />
        <Grain />
        <ScrollBeam />
        <SmoothProvider>{children}</SmoothProvider>
      </body>
    </html>
  );
}
