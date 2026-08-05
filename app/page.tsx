import Image from "next/image"
import Link from "next/link"
import { Suspense } from "react"

import { ContactForm } from "@/components/contact-form"
import { ContactSection } from "@/components/contact-section"
import { Container } from "@/components/container"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { BenefitList, SectionHeading } from "@/components/service-card"
import { ServicesGrid } from "@/components/services-grid"
import {
  czechYearsWord,
  getYearsOfExperience,
} from "@/lib/years-of-experience"

/** Denní ISR — po Novém roce se počet let aktualizuje bez redeploye. */
export const revalidate = 86400

const veriteleBenefits = [
  "Žádné omezení spodní hranice pro vymáhání pohledávek – postaráme se o pohledávky jakékoli výše",
  "Odměna splatná až po skutečné úhradě dlužníkem – platíte pouze za úspěšné vymožení",
  "Bez záloh a plateb předem – žádné skryté poplatky",
  "Individuální přístup ke každé pohledávce – řešení přizpůsobené konkrétní situaci",
  "Důkladné prověření bonity a majetku dlužníka – zvýšení šance na úspěšné inkaso",
  "Pravidelné reporty o průběhu vymáhání – transparentní přehled",
  "Efektivní a rychlé řešení – minimalizace finančních ztrát",
]

export default function HomePage() {
  const yearsOfExperience = getYearsOfExperience()

  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section
          className="relative overflow-hidden bg-gradient-to-br from-[var(--color-surface-cream)] via-white to-[rgba(151,191,12,0.08)]"
          aria-label="Úvod"
        >
          <div
            className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[var(--color-primary)]/10 blur-3xl md:h-96 md:w-96 md:bg-[var(--color-primary)]/15"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute -bottom-24 -left-16 h-40 w-40 rounded-full bg-[var(--color-primary)]/8 blur-3xl md:h-48 md:w-48 md:bg-[var(--color-primary)]/10"
            aria-hidden
          />
          <Container className="relative py-12 md:py-20 lg:py-24">
            <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_auto] lg:gap-14">
              <div>
                <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--color-primary)]/20 bg-white/80 px-3.5 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.08em] text-[var(--color-primary)]">
                  Více než {yearsOfExperience} {czechYearsWord(yearsOfExperience)} zkušeností
                </p>
                <h1 className="font-[family-name:var(--font-instrument)] text-[1.75rem] font-semibold leading-[1.25] tracking-[0.2px] text-[var(--color-foreground)] sm:text-4xl sm:leading-tight md:text-[2.35rem] md:leading-snug">
                  Inkasní kancelář specializující se na efektivní vymáhání pohledávek a
                  optimalizaci cash flow věřitelů
                </h1>
                <p className="mt-5 max-w-2xl text-body-muted sm:mt-6">
                  Díky našim dlouholetým zkušenostem a spolupráci s podnikatelskými subjekty,
                  finančními institucemi, leasingovými společnostmi, telekomunikačními operátory i
                  jednotlivci jsme vyvinuli osvědčený a efektivní systém vymáhání pohledávek.
                  Spolupracujeme s ověřenými odborníky v oblasti práva, exekucí a financí, což nám
                  umožňuje dosahovat významné úspěšnosti při vymáhání. Každý případ řešíme
                  individuálně a s maximálním důrazem na efektivitu a transparentnost celého
                  procesu.
                </p>
                <div className="mt-8 flex flex-col gap-3.5 sm:mt-9 sm:flex-row sm:flex-wrap sm:gap-3">
                  <Link
                    href="/#formular"
                    className="inline-flex h-14 w-full items-center justify-center rounded-2xl bg-[var(--color-primary)] px-8 text-[0.9375rem] font-semibold tracking-wide text-white transition-colors hover:bg-[var(--color-primary-hover)] sm:h-12 sm:w-auto sm:rounded-xl sm:px-7 sm:text-sm"
                  >
                    Nezávazná konzultace
                  </Link>
                  <Link
                    href="/#veritele"
                    className="inline-flex h-14 w-full items-center justify-center rounded-2xl bg-white px-8 text-[0.9375rem] font-semibold tracking-wide text-[var(--color-foreground)] shadow-[0_0_0_1px_rgba(17,17,17,0.08)] transition-colors hover:bg-[var(--color-surface-cream)] hover:shadow-[0_0_0_1px_rgba(151,191,12,0.35)] sm:h-12 sm:w-auto sm:rounded-xl sm:px-7 sm:text-sm"
                  >
                    Pro věřitele
                  </Link>
                </div>
              </div>

              <div className="mx-auto mt-4 flex flex-col items-center sm:mt-0">
                <div className="relative flex size-40 items-center justify-center rounded-full border-[5px] border-[var(--color-primary)] bg-white shadow-[0_12px_40px_-16px_rgba(17,17,17,0.35)] md:size-52 md:border-[6px]">
                  <span className="font-[family-name:var(--font-instrument)] text-5xl font-bold text-[var(--color-foreground)] md:text-7xl">
                    {yearsOfExperience}
                  </span>
                  <Image
                    src="/images/puzzle.png"
                    alt=""
                    width={56}
                    height={56}
                    className="absolute -bottom-1 -right-1 size-12 rounded-lg object-cover shadow-md md:-bottom-2 md:-right-2 md:size-14"
                  />
                </div>
                <p className="mt-5 text-center text-sm font-medium leading-relaxed text-[var(--color-muted)]">
                  let specializace
                  <br />
                  na inkaso pohledávek
                </p>
              </div>
            </div>
          </Container>
        </section>

        {/* Services */}
        <section id="sluzby" className="bg-[var(--color-surface-cream)]/35 py-16 md:py-20" aria-label="Služby">
          <Container>
            <SectionHeading className="text-center">Naše služby</SectionHeading>
            <p className="mx-auto mt-4 max-w-2xl text-center text-body-muted">
              Komplexní inkaso, odkup pohledávek, upomínkový servis i konsolidace závazků —
              transparentně a s individuálním přístupem.
            </p>
            <ServicesGrid />
          </Container>
        </section>

        {/* Pro věřitele */}
        <section
          id="veritele"
          className="bg-[var(--color-section-tint)] py-16 md:py-20"
          aria-label="Pro věřitele"
        >
          <Container>
            <div className="mx-auto max-w-3xl">
              <SectionHeading>Pro věřitele</SectionHeading>
              <div className="mt-5 space-y-4 text-body-foreground">
                <p>
                  Naše inkasní kancelář vystupuje vůči dlužníkům jako nezávislý specializovaný
                  subjekt na základě příkazní smlouvy či plné moci v souladu se zákonem.
                </p>
                <p>
                  Spolupráce s námi přináší nejen efektivní vymáhání pohledávek, ale také prevenci
                  vzniku problémových závazků. Díky našim zkušenostem pomáháme klientům nastavit
                  vhodné platební podmínky a minimalizovat rizika spojená s neuhrazenými fakturami.
                </p>
              </div>
              <p className="mt-6 mb-3 font-semibold text-[var(--color-foreground)]">
                Výhody spolupráce s námi:
              </p>
              <BenefitList items={veriteleBenefits} />
              <p className="mt-6 text-body-foreground">
                Díky našemu odbornému a systematickému přístupu si můžete být jisti, že o vaše
                pohledávky bude postaráno s maximální péčí.
              </p>
              <p className="mt-4 text-body-foreground">
                Máte dotazy nebo potřebujete konzultaci ohledně konkrétní pohledávky?{" "}
                <Link
                  href="/#formular"
                  className="font-medium text-[var(--color-primary)] underline-offset-2 hover:underline"
                >
                  Neváhejte nás kontaktovat
                </Link>
                .
              </p>
            </div>
          </Container>
        </section>

        {/* Pro dlužníky + form */}
        <section id="dluznici" className="bg-white py-16 md:py-20" aria-label="Pro dlužníky">
          <Container>
            <div className="grid gap-10 lg:grid-cols-2 lg:gap-14 lg:items-start">
              <div>
                <SectionHeading>Pro dlužníky</SectionHeading>
                <div className="mt-5 space-y-4 text-body-foreground">
                  <p>
                    Obdrželi jste upomínku o zaplacení dluhu? Vaší povinností je vyrovnat své
                    nesplněné závazky.
                  </p>
                  <div className="my-6 flex justify-center lg:justify-start">
                    <div className="inline-block rotate-[-2deg] rounded-lg border-[3px] border-red-600 px-6 py-3.5 text-center">
                      <span className="font-[family-name:var(--font-instrument)] text-base font-bold uppercase tracking-wide text-red-600 sm:text-lg md:text-xl">
                        Upomínka neplatiči
                      </span>
                    </div>
                  </div>
                  <p>
                    Pokud jste v prodlení s platbou a plánujete dluh uhradit, doporučujeme nás co
                    nejdříve kontaktovat – telefonicky nebo prostřednictvím níže uvedeného
                    kontaktního formuláře. Sdělíme Vám přesnou částku k úhradě, která může zahrnovat
                    úroky z prodlení, neuhrazené poplatky, smluvní pokuty a náklady spojené s
                    vymáháním.
                  </p>
                  <p>
                    Pokud nejste schopni dluh uhradit jednorázově, neváhejte nás kontaktovat co
                    nejdříve. V některých případech je možné dohodnout splátkový kalendář nebo jiný
                    způsob řešení, který Vám pomůže situaci zvládnout. Čím dříve nás oslovíte, tím
                    větší šanci máte na dohodu bez dalších sankcí a právních kroků.
                  </p>
                  <p className="font-medium">
                    Neodkládejte řešení své situace – čím dříve jednáte, tím jednodušší a levnější
                    může být její vyřešení.
                  </p>
                </div>
              </div>

              <div id="formular">
                <SectionHeading>Kontaktní formulář</SectionHeading>
                <p className="mt-2 text-body-muted">
                  Vyplňte formulář — ozveme se a domluvíme další postup.
                </p>
                <div className="mt-6 rounded-2xl bg-[var(--color-surface-cream)]/50 p-6 shadow-[0_10px_36px_-16px_rgba(17,17,17,0.18)] ring-1 ring-black/[0.04] sm:p-8">
                  <Suspense fallback={null}>
                    <ContactForm />
                  </Suspense>
                </div>
              </div>
            </div>
          </Container>
        </section>

        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
