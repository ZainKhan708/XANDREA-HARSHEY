import type { Metadata } from "next";
import type { ReactNode } from "react";
import "../styles.css";
import "./globals.css";
import SiteInteractions from "@/components/SiteInteractions";
import XandreaChatBot from "@/components/XandreaChatBot";

export const metadata: Metadata = {
  title: "Xandrea Harshey Services Inc.",
  description:
    "A Canadian diversified business group focused on construction, facility services, international trade, property services, and strategic ventures.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
        <SiteInteractions />
        <XandreaChatBot />
      </body>
    </html>
  );
}
