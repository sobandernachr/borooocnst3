import type { Metadata } from "next";
import { NextIntlClientProvider } from 'next-intl'
import { getMessages } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { Cairo, Tajawal, Montserrat, Roboto } from "next/font/google";
import "../globals.css";
import ClientBody from "./ClientBody";
import Script from "next/script";
import { locales, type Locale } from '@/i18n/request'
import { createClient } from '@/lib/supabase/server'

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic"],
  display: 'swap',
});

const tajawal = Tajawal({
  variable: "--font-tajawal",
  subsets: ["arabic"],
  weight: ['200', '300', '400', '500', '700', '800', '900'],
  display: 'swap',
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: 'swap',
});

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ['300', '400', '500', '700', '900'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: "BORA Construction - بُرى للإنشاءات",
  description: "شركة مغربية رائدة في مجال الإنشاءات والبناء | Leading Moroccan construction company",
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: { locale: string }
}) {
  const { locale } = await params

  // Validate locale
  if (!locales.includes(locale as Locale)) {
    notFound()
  }

  // Get translations
  const messages = await getMessages()

  // Load brand colors from Supabase
  const supabase = await createClient()
  const { data: settings } = await supabase
    .from('company_settings')
    .select('primary_color, secondary_color, accent_color')
    .single()

  const isRTL = locale === 'ar'

  return (
    <html
      lang={locale}
      dir={isRTL ? 'rtl' : 'ltr'}
      className={`${cairo.variable} ${tajawal.variable} ${montserrat.variable} ${roboto.variable}`}
    >
      <head>
        <Script
          crossOrigin="anonymous"
          src="//unpkg.com/same-runtime/dist/index.global.js"
        />
        {settings && (
          <style>{`
            :root {
              --primary: ${settings.primary_color || '#1A5632'};
              --secondary: ${settings.secondary_color || '#F39C12'};
              --accent: ${settings.accent_color || '#2C3E50'};
              --primary-rgb: ${hexToRgb(settings.primary_color || '#1A5632')};
              --secondary-rgb: ${hexToRgb(settings.secondary_color || '#F39C12')};
              --accent-rgb: ${hexToRgb(settings.accent_color || '#2C3E50')};
            }
          `}</style>
        )}
      </head>
      <body suppressHydrationWarning className="antialiased">
        <NextIntlClientProvider messages={messages}>
          <ClientBody>{children}</ClientBody>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

function hexToRgb(hex: string): string {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`
    : '0, 0, 0';
}
