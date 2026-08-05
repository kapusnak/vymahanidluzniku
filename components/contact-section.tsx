import type { ReactNode } from "react"
import Image from "next/image"
import { Instagram, Mail, MapPin, Phone } from "lucide-react"

import { Container } from "@/components/container"

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.85 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}

function ContactIcon({ children }: { children: ReactNode }) {
  return (
    <span
      className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--color-primary)]/10 text-[var(--color-primary)]"
      aria-hidden
    >
      {children}
    </span>
  )
}

const phones = [
  {
    tel: "+420776680720",
    display: "+420 776 680 720",
  },
  {
    tel: "+420776075150",
    display: "+420 776 075 150",
  },
] as const

export function ContactSection() {
  return (
    <section
      id="kontakty"
      className="relative overflow-hidden bg-[var(--color-section-tint)] py-16 md:py-20"
      aria-label="Kontakty"
    >
      <div
        className="pointer-events-none absolute -right-20 top-0 h-64 w-64 rounded-full bg-[var(--color-primary)]/10 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-16 h-48 w-48 rounded-full bg-[var(--color-primary)]/8 blur-3xl"
        aria-hidden
      />

      <Container className="relative">
        <div className="max-w-2xl">
          <h2 className="font-[family-name:var(--font-instrument)] text-2xl font-semibold text-[var(--color-foreground)] md:text-[2.1rem]">
            Kontaktujte nás
          </h2>
          <p className="mt-2 text-body-muted">
            Ozvěte se telefonicky, e-mailem nebo přes WhatsApp — rádi poradíme s konkrétní
            pohledávkou.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-10 lg:items-start">
          {/* Company card */}
          <div className="rounded-2xl bg-white p-6 shadow-[0_12px_36px_-18px_rgba(17,17,17,0.28)] ring-1 ring-black/[0.06] sm:p-7">
            <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-5">
              <div className="flex h-[88px] w-[88px] shrink-0 items-center justify-center rounded-2xl bg-[var(--color-section-tint)] ring-1 ring-black/[0.05]">
                <Image
                  src="/images/puzzle.png"
                  alt="Inkasní kancelář"
                  width={56}
                  height={56}
                  className="h-14 w-14 object-contain"
                />
              </div>
              <div>
                <p className="text-lg font-semibold leading-snug text-[var(--color-foreground)] md:text-xl">
                  Inkasní kancelář
                </p>
                <p className="mt-1 text-sm text-[var(--color-muted)]">
                  Smart Finvest s.r.o.
                </p>
                <p className="mt-0.5 text-sm text-[var(--color-muted)]">IČ: 23627000</p>
              </div>
            </div>

            <div className="mt-6 flex gap-3 border-t border-black/[0.06] pt-5">
              <ContactIcon>
                <MapPin className="h-[1.125rem] w-[1.125rem]" strokeWidth={2.25} />
              </ContactIcon>
              <div>
                <p className="text-sm font-medium text-[var(--color-muted)]">Adresa</p>
                <p className="mt-0.5 text-body-foreground">
                  Podvesná VII/6192
                  <br />
                  760 01 Zlín
                </p>
              </div>
            </div>
          </div>

          {/* Contact channels */}
          <div className="space-y-6">
            <ul className="space-y-5">
              <li className="flex gap-3">
                <ContactIcon>
                  <Mail className="h-[1.125rem] w-[1.125rem]" strokeWidth={2.25} />
                </ContactIcon>
                <div>
                  <p className="text-sm font-medium text-[var(--color-muted)]">E-mail</p>
                  <div className="mt-0.5 flex flex-col gap-0.5">
                    <a
                      href="mailto:info@vymahanidluzniku.cz"
                      className="text-body-foreground transition-colors hover:text-[var(--color-primary)]"
                    >
                      info@vymahanidluzniku.cz
                    </a>
                    <a
                      href="mailto:inkaso.pohledavek@seznam.cz"
                      className="text-body-foreground transition-colors hover:text-[var(--color-primary)]"
                    >
                      inkaso.pohledavek@seznam.cz
                    </a>
                  </div>
                </div>
              </li>
            </ul>

            <ul className="space-y-3">
              {phones.map((phone) => (
                <li key={phone.tel}>
                  <a
                    href={`tel:${phone.tel}`}
                    className="group flex items-center gap-3 rounded-2xl bg-white/70 px-4 py-3.5 shadow-[0_0_0_1px_rgba(17,17,17,0.06)] transition-colors hover:bg-white hover:shadow-[0_0_0_1px_rgba(151,191,12,0.35)]"
                  >
                    <ContactIcon>
                      <Phone className="h-[1.125rem] w-[1.125rem]" strokeWidth={2.25} />
                    </ContactIcon>
                    <span className="min-w-0 font-semibold text-[var(--color-foreground)] transition-colors group-hover:text-[var(--color-primary)]">
                      {phone.display}
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <a
              href="https://wa.me/420776680720"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex max-w-full items-center gap-3 rounded-xl border border-[#25D366]/45 bg-white/60 px-4 py-3 transition-colors hover:border-[#25D366] hover:bg-[#25D366]/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]/40 focus-visible:ring-offset-2"
            >
              <WhatsAppIcon className="h-7 w-7 shrink-0 text-[#25D366]" />
              <span className="min-w-0">
                <span className="block text-sm font-semibold leading-snug text-[var(--color-foreground)] sm:text-base">
                  Napište nám na WhatsApp
                </span>
                <span className="mt-0.5 block text-xs leading-snug text-[var(--color-muted)] sm:text-sm">
                  Rychlá zpráva — odpovíme co nejdříve
                </span>
              </span>
            </a>

            <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
              <div className="flex gap-3">
                <ContactIcon>
                  <Instagram className="h-[1.125rem] w-[1.125rem]" strokeWidth={2.25} />
                </ContactIcon>
                <div>
                  <p className="text-sm font-medium text-[var(--color-muted)]">Instagram</p>
                  <a
                    href="https://www.instagram.com/inkasni_kancelar/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 text-body-foreground transition-colors hover:text-[var(--color-primary)]"
                  >
                    Sledujte nás
                  </a>
                </div>
              </div>

              <div className="flex flex-col items-start gap-3">
                <div>
                  <p className="text-sm font-medium text-[var(--color-muted)]">QR kontakt</p>
                  <p className="mt-1 max-w-[16rem] text-sm leading-relaxed text-[var(--color-foreground)]/80">
                    Naskenujte a uložte si naše kontakty do telefonu.
                  </p>
                </div>
                <div className="rounded-2xl bg-white p-2.5 shadow-[0_10px_36px_-16px_rgba(17,17,17,0.2)] ring-1 ring-black/[0.05]">
                  <Image
                    src="/images/qr-kontakty.jpg"
                    alt="QR kód – kontakty Inkasní kanceláře"
                    width={148}
                    height={148}
                    className="rounded-xl"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
