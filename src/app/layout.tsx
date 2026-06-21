import type { Metadata } from "next";
import "./globals.css";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { LanguageProvider } from "@/i18n/LanguageContext";

export const metadata: Metadata = {
  title: "Samurai Analytics | Football Intelligence",
  description: "Data analysis and AI platform explaining the success of Japanese football through data visualization.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <LanguageProvider>
          <DashboardLayout>
            {children}
          </DashboardLayout>
        </LanguageProvider>
      </body>
    </html>
  );
}
