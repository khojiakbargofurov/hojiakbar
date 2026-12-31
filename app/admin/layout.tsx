import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "./admin.css";
import "../story.css";

export const metadata: Metadata = {
  title: "Maqolalar · Hojiakbar G‘ofurov",
  robots: { index: false, follow: false },
  icons: { icon: "/icon.svg" },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uz">
      <body>{children}</body>
    </html>
  );
}
