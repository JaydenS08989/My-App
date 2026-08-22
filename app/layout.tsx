import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Maventra — Client operations, in one place",
  description: "Client onboarding, approvals and delivery — without the email chaos.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB">
      <body>{children}</body>
    </html>
  );
}
