import type { Metadata } from "next";

import "./globals.css";
import { Inter } from "next/font/google";
import { cn } from "@/lib/utils";
import { LanguageProvider } from "./components/languageProvider";
import { headers, cookies } from "next/headers";

const inter = Inter({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Home",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  const country = (await headers()).get('x-vercel-ip-country')
  const saved = (await cookies()).get('locale')?.value

  const locale = 
  
    saved === 'en' || saved === 'pt-BR'
    ? saved
    : country === 'BR'
      ? 'pt-BR'
      : 'en' 

  return (
    <html lang={locale} className={cn("font-sans", inter.variable)}>
      <LanguageProvider initialLocale={locale}>
      <body>
        {children}
      </body>
      </LanguageProvider>
    </html>
  );
}
