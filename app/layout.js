import "./globals.css";

const DESC = "Computer science student at UNF and photographer. VR and HCI research, projects, experience, and photographs.";

export const metadata = {
  metadataBase: new URL("https://manasvi-portfolio-nine.vercel.app"),
  title: "Manasvi Mathur · folio",
  description: DESC,
  openGraph: {
    title: "Manasvi Mathur · folio",
    description: DESC,
    url: "/",
    siteName: "Manasvi Mathur",
    type: "website",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Manasvi Mathur: CS at UNF, VR + HCI research, photographer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Manasvi Mathur · folio",
    description: DESC,
    images: ["/og.jpg"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400..900;1,6..96,400..900&family=DM+Serif+Display:ital@0;1&family=Didact+Gothic&family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=Cormorant+Garamond:ital,wght@0,300..700;1,300..700&family=JetBrains+Mono:ital,wght@0,400..700;1,400..700&family=Pinyon+Script&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
