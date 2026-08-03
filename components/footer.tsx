import Image from "next/image"
import Link from "next/link"
import { Instagram } from "lucide-react"

import { Container } from "@/components/container"
import { SectionRule } from "@/components/section-rule"

export function Footer() {
  const year = new Date().getFullYear()
  const linkSubtle =
    "text-sm leading-normal text-white/65 no-underline transition-colors hover:text-white hover:underline hover:decoration-white/35 hover:underline-offset-2"

  return (
    <footer id="kontakty" className="bg-[var(--color-footer)] text-white">
      <Container className="py-12 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-12">
          <div>
            <h2 className="font-[family-name:var(--font-instrument)] text-2xl font-semibold md:text-[1.75rem]">
              Kontakty
            </h2>
            <p className="mt-1 text-sm font-medium uppercase tracking-wide text-[var(--color-primary)]">
              Inkasní kancelář
            </p>
            <div className="mt-5 space-y-3 text-body-inverse">
              <p>
                Podvesná VII/6192
                <br />
                760 01 Zlín
              </p>
              <p>
                <a
                  href="mailto:inkaso.pohledavek@seznam.cz"
                  className="underline underline-offset-2 hover:text-[var(--color-primary)]"
                >
                  inkaso.pohledavek@seznam.cz
                </a>
                <br />
                <a
                  href="mailto:info@vymahanidluzniku.cz"
                  className="underline underline-offset-2 hover:text-[var(--color-primary)]"
                >
                  info@vymahanidluzniku.cz
                </a>
              </p>
            </div>

            <div className="mt-8">
              <Image
                src="/images/qr-kontakty.jpg"
                alt="QR kód – kontakty Inkasní kanceláře"
                width={140}
                height={140}
                className="rounded-lg bg-white p-1.5"
              />
            </div>
          </div>

          <div className="space-y-6 text-body-inverse">
            <div>
              <p className="font-semibold text-white">Smart Finvest s.r.o.</p>
              <p className="mt-1">IČ: 23627000</p>
            </div>
            <div>
              <p className="font-semibold text-white">Zdeněk Kapušňák</p>
              <p className="mt-1">
                IČ 670 20 283
                <br />
                <a href="tel:+420776680720" className="hover:text-[var(--color-primary)]">
                  +420 776 680 720
                </a>
              </p>
            </div>
            <div>
              <p className="font-semibold text-white">Michal Kapušňák</p>
              <p className="mt-1">
                IČ 680 08 392
                <br />
                <a href="tel:+420776075150" className="hover:text-[var(--color-primary)]">
                  +420 776 075 150
                </a>
              </p>
            </div>
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-white/80 transition-colors hover:text-[var(--color-primary)]"
              aria-label="Instagram"
            >
              <Instagram className="h-5 w-5" aria-hidden />
              Instagram
            </a>
          </div>
        </div>

        <div className="mt-10 space-y-1.5 pt-6 text-center text-xs leading-normal text-white/65">
          <SectionRule className="mb-5 bg-white/20" />
          <ul className="mb-5 flex flex-col items-center gap-1.5 sm:flex-row sm:justify-center sm:gap-6">
            <li>
              <Link href="/ochrana-osobnich-udaju" className={linkSubtle}>
                Ochrana osobních údajů
              </Link>
            </li>
            <li>
              <Link href="/zasady-cookies" className={linkSubtle}>
                Zásady cookies
              </Link>
            </li>
          </ul>
          <p className="pt-0.5 text-white/95">
            © {year} Inkasní kancelář / Smart Finvest s.r.o. Všechna práva vyhrazena.
          </p>
        </div>
      </Container>
    </footer>
  )
}
