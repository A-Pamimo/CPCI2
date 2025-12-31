import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Grocery Gap | The Cost You Feel",
  description: "Why official inflation statistics miss what your wallet knows. An interactive exploration of perceived vs. measured inflation.",
  keywords: ["inflation", "CPI", "economics", "consumer prices", "shrinkflation", "housing costs"],
  authors: [{ name: "CPCI Research" }],
  openGraph: {
    title: "The Grocery Gap | The Cost You Feel",
    description: "Why official inflation statistics miss what your wallet knows.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
