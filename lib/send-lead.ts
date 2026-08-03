import { trackLeadGenerated } from "@/lib/track-lead-conversion"

export type LeadParams = {
  source: "dotaz" | "popup"
  phone: string
  email?: string
  name?: string
  debtorName?: string
  ic?: string
  address?: string
  dotaz?: string
  /** Current path for GA (e.g. /); set for popup phone leads */
  pagePath?: string
}

export async function sendLead(params: LeadParams): Promise<void> {
  const res = await fetch("/api/lead", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      source: params.source,
      phone: params.phone,
      ...(params.email != null ? { email: params.email } : {}),
      ...(params.name != null ? { name: params.name } : {}),
      ...(params.debtorName != null ? { debtorName: params.debtorName } : {}),
      ...(params.ic != null ? { ic: params.ic } : {}),
      ...(params.address != null ? { address: params.address } : {}),
      ...(params.dotaz != null ? { dotaz: params.dotaz } : {}),
      ...(params.pagePath != null ? { pagePath: params.pagePath } : {}),
    }),
  })

  if (!res.ok) {
    let detail = `HTTP ${res.status}`
    try {
      const data = (await res.json()) as { error?: string }
      if (data.error?.trim()) detail = data.error.trim()
    } catch {
      /* ignore */
    }
    console.error("[lead]", detail)
    throw new Error(`Odeslání zprávy selhalo: ${detail}`)
  }

  trackLeadGenerated({
    source: params.source,
    ...(params.pagePath != null && params.pagePath !== ""
      ? { pagePath: params.pagePath }
      : {}),
  })
}

/** Rohový popup – pouze telefon. */
export async function sendPopupPhone(phone: string, pagePath?: string): Promise<void> {
  await sendLead({ source: "popup", phone, pagePath })
}
