"use client"

import { ArrowLeftRight, BellRing, CalendarClock, Scale } from "lucide-react"

import { ServiceCard } from "@/components/service-card"

const services = [
  {
    icon: Scale,
    title: "Inkaso pohledávek",
    short:
      "Komplexní vymáhání – od mimosoudního řešení přes soudní řízení až po exekuci.",
    paragraphs: [
      "Poskytujeme komplexní služby v oblasti vymáhání pohledávek – od mimosoudního řešení s důrazem na osobní jednání s dlužníkem, přes soudní řízení až po exekuci ve spolupráci s renomovanou advokátní kanceláří.",
      "Postaráme se také o správu pohledávek, včetně upomínkového servisu, aby byly Vaše závazky efektivně řešeny a včas uhrazeny. Naším cílem je minimalizovat Vaše finanční rizika a zajistit maximální úspěšnost inkasa s odborným a systematickým přístupem.",
      "Našim klientům nabízíme nejen samotné vymáhání pohledávek, ale i poradenství v oblasti prevence neuhrazených závazků. Pracujeme transparentně a pravidelně informujeme věřitele o průběhu vymáhání, aby měli vždy přehled o stavu svých pohledávek.",
    ],
  },
  {
    icon: ArrowLeftRight,
    title: "Nákup a prodej pohledávek",
    short: "Odkup jednotlivých pohledávek i celých portfolií za férové podmínky.",
    paragraphs: [
      "Nabízíme možnost odkoupení jednotlivých pohledávek i celých portfolií, případně jejich částí. Každou transakci posuzujeme individuálně s ohledem na stáří, výši a způsob zajištění pohledávky.",
      "Nákup a prodej pohledávek je ideální volbou pro firmy, které chtějí minimalizovat administrativní zátěž a soustředit se na svůj hlavní byznys. Pokud nechcete čekat na vymáhání, nabízíme možnost odkupu pohledávky za předem dohodnutých podmínek.",
      "Díky našemu flexibilnímu přístupu pomáháme věřitelům rychle získat finance a minimalizovat rizika spojená s neuhrazenými závazky. Nechte starosti s pohledávkami na nás.",
    ],
    benefitsTitle: "Proč využít odkup pohledávek?",
    benefits: [
      "Rychlé získání finančních prostředků bez čekání na úhradu",
      "Eliminace rizika nevymahatelných pohledávek",
      "Zjednodušení správy firemního cash flow",
      "Transparentní podmínky a férové ocenění",
      "Efektivní řešení pro věřitele",
    ],
  },
  {
    icon: BellRing,
    title: "Upomínkový servis",
    short: "Včasná správa pohledávek před i po splatnosti – ochrana cash flow.",
    paragraphs: [
      "Upomínkový servis zajišťujeme jak u pohledávek po splatnosti, tak i u těch, které dosud splatné nejsou. Díky včasné správě pohledávek minimalizujeme riziko prodlení a pomáháme věřitelům k rychlejšímu inkasu dlužné částky.",
      "Včasné zasílání upomínek pomáhá nejen snížit riziko neplacení, ale také předejít zbytečným komplikacím. Pravidelné upomínání hraje klíčovou roli nejen při prevenci opožděných plateb, ale také jako podklad pro případné právní kroky v soudním řízení.",
      "S naším systémovým přístupem získáte efektivní nástroj pro správu pohledávek a ochranu svých finančních prostředků.",
    ],
    benefitsTitle: "Výhody upomínkového servisu:",
    benefits: [
      "Minimalizace rizika neuhrazených faktur",
      "Ochrana cash flow a finanční stability",
      "Profesionální komunikace s dlužníky",
      "Prevence právních sporů a zbytečných nákladů",
      "Zachování dobrých obchodních vztahů",
    ],
  },
  {
    icon: CalendarClock,
    title: "Konsolidace závazků",
    short: "Splátkové kalendáře a řešení výhodná pro věřitele i dlužníky.",
    paragraphs: [
      "Konsolidace závazků dlužníka umožňuje efektivní vypořádání dluhů a zajištění úplného inkasa pohledávky pro věřitele. Při splnění stanovených podmínek dlužníkem se tento proces stává výhodným řešením pro obě strany – dlužník získá možnost snížit svou finanční zátěž, zatímco věřitel dosáhne úhrady své pohledávky.",
      "V případě potřeby lze dohodnout individuální splátkový kalendář, který zohlední situaci dlužníka a zároveň zajistí věřiteli pravidelné splátky. Naším cílem je najít oboustranně přijatelnou cestu k vyřešení dluhové situace.",
      "Neváhejte nás kontaktovat pro konzultaci a nalezení optimálního řešení.",
    ],
    benefitsTitle: "Výhody konsolidace závazků:",
    benefits: [
      "Možnost rozložení dluhu do splátek dle finančních možností dlužníka",
      "Minimalizace sankcí, úroků z prodlení a právních kroků",
      "Efektivní způsob, jak věřitelé získají zpět své finanční prostředky",
      "Ochrana dlužníka před dalším navyšováním závazků",
    ],
  },
]

export function ServicesGrid() {
  return (
    <div className="mt-12 grid gap-7 sm:grid-cols-2 sm:gap-8">
      {services.map((item) => (
        <ServiceCard
          key={item.title}
          icon={item.icon}
          title={item.title}
          short={item.short}
          paragraphs={item.paragraphs}
          benefitsTitle={item.benefitsTitle}
          benefits={item.benefits}
        />
      ))}
    </div>
  )
}
