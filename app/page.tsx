import Image from "next/image"
import Link from "next/link"
import { Suspense } from "react"

import { ContactForm } from "@/components/contact-form"
import { Container } from "@/components/container"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { BenefitList, SectionHeading } from "@/components/service-card"
import { ServicesGrid } from "@/components/services-grid"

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
            className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[var(--color-primary)]/15 blur-3xl md:h-96 md:w-96"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute -bottom-20 -left-10 h-48 w-48 rounded-full bg-[var(--color-primary)]/10 blur-3xl"
            aria-hidden
          />
          <Container className="relative py-14 md:py-20 lg:py-24">
            <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_auto] lg:gap-14">
              <div>
                <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--color-primary)]/25 bg-white/80 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[var(--color-primary)]">
                  Více než 25 let zkušeností
                </p>
                <h1 className="font-[family-name:var(--font-instrument)] text-3xl font-semibold leading-tight tracking-[0.2px] text-[var(--color-foreground)] sm:text-4xl md:text-[2.35rem] md:leading-snug">
                  Jsme inkasní kancelář s více než 25letou specializací na efektivní vymáhání
                  pohledávek a optimalizaci cash flow věřitelů.
                </h1>
                <p className="mt-6 max-w-2xl text-body-muted">
                  Díky našim dlouholetým zkušenostem a spolupráci s podnikatelskými subjekty,
                  finančními institucemi, leasingovými společnostmi, telekomunikačními operátory i
                  jednotlivci jsme vyvinuli osvědčený a efektivní systém vymáhání pohledávek.
                  Spolupracujeme s ověřenými odborníky v oblasti práva, exekucí a financí, což nám
                  umožňuje dosahovat významné úspěšnosti při vymáhání. Každý případ řešíme
                  individuálně a s maximálním důrazem na efektivitu a transparentnost celého
                  procesu.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href="/#formular"
                    className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-[var(--color-primary)] px-7 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-primary-hover)]"
                  >
                    Nezávazná konzultace
                  </Link>
                  <Link
                    href="/#veritele"
                    className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-black/15 bg-white px-7 text-sm font-semibold text-[var(--color-foreground)] transition-colors hover:border-[var(--color-primary)]/40 hover:bg-[var(--color-surface-cream)]"
                  >
                    Pro věřitele
                  </Link>
                </div>
              </div>

              <div className="mx-auto flex flex-col items-center">
                <div className="relative flex h-44 w-44 items-center justify-center rounded-full border-[6px] border-[var(--color-primary)] bg-white shadow-lg md:h-52 md:w-52">
                  <span className="font-[family-name:var(--font-instrument)] text-6xl font-bold text-[var(--color-foreground)] md:text-7xl">
                    25
                  </span>
                  <Image
                    src="/images/puzzle.png"
                    alt=""
                    width={56}
                    height={56}
                    className="absolute -bottom-2 -right-2 h-14 w-14 rounded-lg object-cover shadow-md"
                  />
                </div>
                <p className="mt-4 text-center text-sm font-medium text-[var(--color-muted)]">
                  let specializace
                  <br />
                  na inkaso pohledávek
                </p>
              </div>
            </div>
          </Container>
        </section>

        {/* Services */}
        <section id="sluzby" className="bg-white py-14 md:py-20" aria-label="Služby">
          <Container>
            <SectionHeading className="text-center">Naše služby</SectionHeading>
            <p className="mx-auto mt-3 max-w-2xl text-center text-body-muted">
              Komplexní inkaso, odkup pohledávek, upomínkový servis i konsolidace závazků —
              transparentně a s individuálním přístupem.
            </p>
            <ServicesGrid />
          </Container>
        </section>

        {/* Pro věřitele */}
        <section
          id="veritele"
          className="bg-[var(--color-section-tint)] py-14 md:py-20"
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
        <section id="dluznici" className="bg-white py-14 md:py-20" aria-label="Pro dlužníky">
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
                    <div className="inline-block rotate-[-2deg] rounded-md border-[3px] border-red-600 px-5 py-3 text-center">
                      <span className="font-[family-name:var(--font-instrument)] text-lg font-bold uppercase tracking-wide text-red-600 md:text-xl">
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
                <div className="mt-6 rounded-2xl border border-[var(--color-foreground)]/[0.08] bg-[var(--color-surface-cream)]/40 p-5 shadow-sm sm:p-8">
                  <Suspense fallback={null}>
                    <ContactForm />
                  </Suspense>
                </div>
              </div>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  )
}
