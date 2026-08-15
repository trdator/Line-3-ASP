import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

const title = "Line 3 Alternative Service Plans";
const description =
  "Public quick reference for 23 Line 3 disruption scenarios, affected areas, mission IDs and note-aligned train movements.";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const forwardedHost = requestHeaders.get("x-forwarded-host")?.split(",")[0].trim();
  const host = forwardedHost || requestHeaders.get("host") || "localhost:3000";
  const forwardedProtocol = requestHeaders
    .get("x-forwarded-proto")
    ?.split(",")[0]
    .trim();
  const protocol = forwardedProtocol || (host.startsWith("localhost") ? "http" : "https");
  const origin = `${protocol}://${host}`;
  const socialImage = `${origin}/og.png`;

  return {
    metadataBase: new URL(origin),
    title,
    description,
    applicationName: "Line 3 ASP Public Reference",
    robots: { index: true, follow: true },
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      url: "/",
      title,
      description,
      siteName: "Line 3 ASP Public Reference",
      images: [
        {
          url: socialImage,
          width: 1732,
          height: 908,
          alt: "Line 3 Alternative Service Plans - 23 disruption scenarios across 22 stations",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [socialImage],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
