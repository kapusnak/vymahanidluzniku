"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Menu, X } from "lucide-react"

import { Container } from "@/components/container"
import { cn } from "@/lib/utils"

const navItems = [
  { href: "/#veritele", label: "Pro věřitele" },
  { href: "/#dluznici", label: "Pro dlužníky" },
  { href: "/#kontakty", label: "Kontakty" },
]

export function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-foreground)]/[0.06] bg-white/95 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-4 md:h-[4.5rem]">
        <Link href="/" className="flex shrink-0 items-center gap-2.5" onClick={() => setOpen(false)}>
          <Image
            src="/images/puzzle.png"
            alt=""
            width={40}
            height={40}
            className="h-9 w-9 rounded-md object-cover md:h-10 md:w-10"
            priority
          />
          <span className="flex flex-col leading-tight">
            <span className="font-[family-name:var(--font-instrument)] text-sm font-semibold tracking-wide text-[var(--color-foreground)] md:text-base">
              INKASNÍ KANCELÁŘ
            </span>
            <span className="hidden text-[0.7rem] text-[var(--color-muted)] sm:block">
              inkaso a správa pohledávek
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Hlavní navigace">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[var(--color-foreground)]/80 transition-colors hover:text-[var(--color-primary)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[var(--color-foreground)] md:hidden"
          aria-label={open ? "Zavřít menu" : "Otevřít menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </Container>

      <div
        className={cn(
          "border-t border-[var(--color-foreground)]/[0.06] bg-white md:hidden",
          open ? "block" : "hidden",
        )}
      >
        <nav className="flex flex-col px-4 py-3" aria-label="Mobilní navigace">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-3 text-sm font-medium text-[var(--color-foreground)] hover:bg-[var(--color-section-tint)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
