'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useLocale, useTranslations } from 'next-intl'
import { Facebook, Linkedin, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from 'lucide-react'

export default function Footer() {
  const t = useTranslations('footer')
  const tCommon = useTranslations('common')
  const locale = useLocale()

  const quickLinks = [
    { name: tCommon('home'), href: `/${locale}` },
    { name: tCommon('about'), href: `/${locale}/about` },
    { name: tCommon('services'), href: `/${locale}/services` },
    { name: tCommon('projects'), href: `/${locale}/projects` },
    { name: tCommon('careers'), href: `/${locale}/careers` },
    { name: tCommon('news'), href: `/${locale}/news` },
    { name: tCommon('contact'), href: `/${locale}/contact` },
  ]

  const services = [
    { name: 'البناء السكني', href: `/${locale}/services#residential` },
    { name: 'المباني التجارية', href: `/${locale}/services#commercial` },
    { name: 'البنية التحتية', href: `/${locale}/services#infrastructure` },
    { name: 'الترميم', href: `/${locale}/services#renovation` },
    { name: 'الاستشارات', href: `/${locale}/services#consulting` },
    { name: 'إدارة المشاريع', href: `/${locale}/services#management` },
  ]

  const socialLinks = [
    { name: 'Facebook', icon: Facebook, href: '#' },
    { name: 'LinkedIn', icon: Linkedin, href: '#' },
    { name: 'Instagram', icon: Instagram, href: '#' },
    { name: 'Twitter', icon: Twitter, href: '#' },
    { name: 'YouTube', icon: Youtube, href: '#' },
  ]

  return (
    <footer className="bg-muted/30 border-t">
      <div className="container mx-auto px-4 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <Link href={`/${locale}`} className="flex items-center gap-2 mb-4">
              <div className="relative w-10 h-10">
                <Image
                  src="/uploads/bora-logo.png"
                  alt="BORA Construction"
                  fill
                  className="object-contain"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none'
                  }}
                />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold text-primary">BORA</span>
                <span className="text-xs text-muted-foreground">Construction</span>
              </div>
            </Link>
            <p className="text-sm text-muted-foreground mb-4">
              شركة مغربية رائدة في مجال الإنشاءات والبناء، نقدم حلول متكاملة للمشاريع السكنية والتجارية والصناعية.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    className="w-9 h-9 rounded-full bg-primary/10 hover:bg-primary hover:text-primary-foreground transition flex items-center justify-center"
                    aria-label={social.name}
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold mb-4">{t('quickLinks')}</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold mb-4">{t('services')}</h3>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service.name}>
                  <Link
                    href={service.href}
                    className="text-sm text-muted-foreground hover:text-primary transition"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold mb-4">{t('contactUs')}</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-sm text-muted-foreground">
                  123 شارع محمد الخامس، الدار البيضاء، المغرب
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                <a href="tel:+212000000000" className="text-sm text-muted-foreground hover:text-primary transition">
                  +212 000 000 000
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                <a href="mailto:contact@boraconstruction.ma" className="text-sm text-muted-foreground hover:text-primary transition">
                  contact@boraconstruction.ma
                </a>
              </li>
              <li className="text-sm text-muted-foreground">
                <strong>ساعات العمل:</strong><br />
                الإثنين - الجمعة: 8:00 - 18:00<br />
                السبت: 9:00 - 13:00
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground text-center md:text-start">
            {t('rights')}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 text-sm">
            <Link href={`/${locale}/privacy`} className="text-muted-foreground hover:text-primary transition">
              {t('privacy')}
            </Link>
            <span className="text-muted-foreground">•</span>
            <Link href={`/${locale}/terms`} className="text-muted-foreground hover:text-primary transition">
              {t('terms')}
            </Link>
            <span className="text-muted-foreground">•</span>
            <Link href={`/${locale}/cookies`} className="text-muted-foreground hover:text-primary transition">
              {t('cookies')}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
