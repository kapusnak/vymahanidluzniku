"use client"

import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react"
import { Check, ChevronDown, type LucideIcon } from "lucide-react"

import { cn } from "@/lib/utils"

export function ServiceCard({
  icon: Icon,
  title,
  short,
  paragraphs,
  benefitsTitle,
  benefits,
}: {
  icon: LucideIcon
  title: string
  short: string
  paragraphs: string[]
  benefitsTitle?: string
  benefits?: string[]
}) {
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const contentRef = useRef<HTMLDivElement>(null)
  const [contentHeight, setContentHeight] = useState(0)

  useEffect(() => {
    const el = contentRef.current
    if (!el) return
    const update = () => setContentHeight(el.scrollHeight)
    update()
    const observer = new ResizeObserver(update)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const toggle = () => setOpen((v) => !v)

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault()
      toggle()
    }
  }

  return (
    <div
      role="button"
      tabIndex={0}
      aria-expanded={open}
      aria-controls={panelId}
      onClick={toggle}
      onKeyDown={onKeyDown}
      className={cn(
        "flex cursor-pointer flex-col rounded-2xl bg-white p-7 ring-1 ring-black/[0.04] transition-[box-shadow,transform,ring-color] duration-300 ease-out motion-reduce:transition-none sm:p-8",
        "shadow-[0_10px_36px_-16px_rgba(17,17,17,0.22)]",
        "hover:-translate-y-1.5 hover:shadow-[0_28px_64px_-14px_rgba(17,17,17,0.42)] hover:ring-[var(--color-primary)]/25",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2",
        open &&
          "-translate-y-1.5 shadow-[0_28px_64px_-14px_rgba(17,17,17,0.42)] ring-[var(--color-primary)]/25",
      )}
    >
      <div className="flex items-start gap-4 sm:gap-5">
        <div
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--color-section-tint)] text-[var(--color-primary)]"
          aria-hidden
        >
          <Icon className="h-5 w-5" strokeWidth={1.75} />
        </div>
        <div className="min-w-0 flex-1 pt-0.5">
          <h3 className="font-[family-name:var(--font-instrument)] text-base font-semibold leading-snug tracking-[0.1px] text-[var(--color-contrast-2)] sm:text-lg">
            {title}
          </h3>
          <p className="mt-2.5 text-body-muted">{short}</p>
        </div>
      </div>

      <span className="mt-6 inline-flex min-h-10 items-center gap-1.5 self-start text-sm font-medium text-[var(--color-primary)]">
        {open ? "Skrýt" : "Více informací"}
        <ChevronDown
          className={cn(
            "h-4 w-4 transition-transform duration-300 ease-out motion-reduce:transition-none",
            open && "rotate-180",
          )}
          aria-hidden
          strokeWidth={2.25}
        />
      </span>

      <div
        id={panelId}
        role="region"
        style={{ maxHeight: open ? contentHeight : 0 }}
        className="overflow-hidden transition-[max-height] duration-300 ease-out motion-reduce:transition-none"
      >
        <div ref={contentRef} className="space-y-3 pt-4 text-body-muted">
          {paragraphs.map((p) => (
            <p key={p.slice(0, 40)}>{p}</p>
          ))}
          {benefits && benefits.length > 0 ? (
            <div className="pt-1">
              {benefitsTitle ? (
                <p className="mb-2 font-semibold text-[var(--color-foreground)]">{benefitsTitle}</p>
              ) : null}
              <ul className="space-y-2">
                {benefits.map((b) => (
                  <li key={b} className="flex gap-2">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-primary)]"
                      strokeWidth={2.5}
                      aria-hidden
                    />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  )
}

export function BenefitList({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn("space-y-3", className)}>
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-body-foreground">
          <Check
            className="mt-1 h-4 w-4 shrink-0 text-[var(--color-primary)]"
            strokeWidth={2.5}
            aria-hidden
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

export function SectionHeading({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <h2
      className={cn(
        "font-[family-name:var(--font-instrument)] text-[1.65rem] font-semibold leading-tight tracking-[0.15px] text-[var(--color-foreground)] md:text-[2rem]",
        className,
      )}
    >
      {children}
    </h2>
  )
}
