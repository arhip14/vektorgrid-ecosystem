import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "../components/language-provider";

export const metadata: Metadata = {
  title: "VektorGrid Systems — Enterprise Digital Ecosystem",
  description: "Full-stack enterprise software ecosystem: CRM, Projects, Tasks, QA, Finance, HR, CMS, and Analytics.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#08090B] text-[#F5F5F7] antialiased">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
