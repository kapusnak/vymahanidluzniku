export type LeadSource = "dotaz" | "popup"

export type LeadPayload = {
  source: LeadSource
  phone: string
  email?: string
  name?: string
  debtorName?: string
  ic?: string
  address?: string
  dotaz?: string
  pagePath?: string
}

/** Brand + contact used in operator/client e-mails for this site. */
const SITE = {
  domain: "vymahanidluzniku.cz",
  brandName: "INKASNÍ KANCELÁŘ",
  contactEmail: "info@vymahanidluzniku.cz",
  signOff: "Váš tým Inkasní kanceláře",
  phones: [
    { tel: "+420776680720", display: "+420 776 680 720", label: "Zdeněk Kapušňák" },
    { tel: "+420776075150", display: "+420 776 075 150", label: "Michal Kapušňák" },
  ],
} as const

const ACCENT = "#97bf0c"
const PLACEHOLDER = "---"

/**
 * Compact E.164-style number for `tel:` links (no spaces).
 * `+420 728 020 048` → `+420728020048`
 */
export function normalizePhoneForTel(phone: string): string {
  const trimmed = phone.trim()
  if (!trimmed) return ""
  const digits = trimmed.replace(/\D/g, "")
  if (digits.length === 12 && digits.startsWith("420")) return `+${digits}`
  if (digits.length === 9) return `+420${digits}`
  return trimmed.replace(/\s/g, "")
}

/** e.g. `+420728020048` → `+420 728 020 048` for readable e-mail body */
export function formatPhoneDisplayForNotification(phone: string): string {
  const trimmed = phone.trim()
  if (!trimmed) return ""
  let digits = trimmed.replace(/\D/g, "")
  if (digits.length >= 11 && digits.startsWith("420")) digits = digits.slice(3)
  const national = digits.slice(0, 9)
  if (national.length !== 9) return trimmed
  const groups = national.match(/.{1,3}/g)?.join(" ") ?? national
  return `+420 ${groups}`
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
}

function leadSourceUrl(): string {
  const origin = (process.env.NEXT_PUBLIC_SITE_URL ?? "").trim().replace(/\/$/, "")
  const cleaned = (origin || "—").replace(/^Odesláno z:\s*/i, "").trim()
  return cleaned || "—"
}

/** Hostname for notify subject, e.g. `[vymahanidluzniku.cz]`. */
function notifyDomainTag(): string {
  const origin = (process.env.NEXT_PUBLIC_SITE_URL ?? "").trim()
  if (origin) {
    try {
      const host = new URL(origin.includes("://") ? origin : `https://${origin}`).hostname.replace(
        /^www\./,
        "",
      )
      if (host) return host
    } catch {
      /* fall through */
    }
  }
  return SITE.domain
}

function isCallbackOnly(source: LeadSource): boolean {
  return source === "popup"
}

export type BuiltLeadEmails = {
  notifySubject: string
  notifyText: string
  notifyHtml: string
  clientSubject: string
  clientText: string
  clientHtml: string
  clientEmail: string
  phoneTel: string
  phoneDisplay: string
}

/** Operator notification HTML. */
function buildNotifyHtml(fields: {
  source: string
  debtorName: string
  phoneTel: string
  phoneDisplay: string
  email: string
  ic: string
  address: string
  dotaz: string
  ip: string
}): string {
  const emailCell = fields.email
    ? `<a href="mailto:${escapeHtml(fields.email)}" style="color: ${ACCENT}; text-decoration: none;">${escapeHtml(fields.email)}</a>`
    : escapeHtml(PLACEHOLDER)
  const phoneCell = fields.phoneTel
    ? `<a href="tel:${escapeHtml(fields.phoneTel)}" style="color: ${ACCENT}; text-decoration: none;">${escapeHtml(fields.phoneDisplay)}</a>`
    : escapeHtml(fields.phoneDisplay || PLACEHOLDER)

  return `
<div style="font-family: system-ui, sans-serif, Arial; font-size: 14px; color: #333333; max-width: 450px; border: 1px solid #e0e0e0; border-radius: 8px; padding: 20px; background-color: #ffffff;">
  <div style="display: flex; align-items: center; margin-bottom: 20px; padding-bottom: 10px; border-bottom: 2px solid ${ACCENT};">
    <div style="padding: 6px 10px; background-color: #f4f8e6; border-radius: 5px; font-size: 20px; line-height: 1;">
      <span style="color: ${ACCENT};">📩</span>
    </div>
    <div style="color: ${ACCENT}; font-size: 17px; font-weight: bold; margin-left: 10px;">
      NOVÝ DOTAZ / KONTAKT
    </div>
  </div>
  <div style="padding: 10px 0;">
    <table role="presentation" style="width: 100%; border-collapse: collapse;">
      <tbody>
        <tr>
          <td style="padding: 5px 0; width: 45%; vertical-align: top;"><strong>Zdroj:</strong></td>
          <td style="padding: 5px 0; text-align: right;">${escapeHtml(fields.source)}</td>
        </tr>
        <tr>
          <td style="padding: 5px 0; width: 45%;"><strong>Jméno dlužníka:</strong></td>
          <td style="padding: 5px 0; text-align: right;">${escapeHtml(fields.debtorName)}</td>
        </tr>
        <tr>
          <td style="padding: 5px 0;"><strong>IČ:</strong></td>
          <td style="padding: 5px 0; text-align: right;">${escapeHtml(fields.ic)}</td>
        </tr>
        <tr>
          <td style="padding: 5px 0;"><strong>Adresa:</strong></td>
          <td style="padding: 5px 0; text-align: right;">${escapeHtml(fields.address)}</td>
        </tr>
        <tr>
          <td style="padding: 5px 0;"><strong>Telefon:</strong></td>
          <td style="padding: 5px 0; text-align: right;">${phoneCell}</td>
        </tr>
        <tr>
          <td style="padding: 5px 0;"><strong>E-mail:</strong></td>
          <td style="padding: 5px 0; text-align: right;">${emailCell}</td>
        </tr>
        <tr>
          <td colspan="2" style="padding: 5px 0; border-top: 1px dashed #cccccc;"></td>
        </tr>
        <tr>
          <td style="padding: 5px 0; vertical-align: top;"><strong>Dotaz:</strong></td>
          <td style="padding: 5px 0; text-align: right; font-weight: 500; white-space: pre-wrap;">${escapeHtml(fields.dotaz)}</td>
        </tr>
        <tr>
          <td style="padding: 5px 0;"><strong>IP adresa:</strong></td>
          <td style="padding: 5px 0; text-align: right; font-weight: 500;">${escapeHtml(fields.ip)}</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>`.trim()
}

/** Client confirmation HTML — footer uses this site's brand. */
function buildClientHtml(fields: {
  debtorName: string
  ic: string
  address: string
  phoneDisplay: string
  email: string
  dotaz: string
  isCallback: boolean
}): string {
  const phoneLines = SITE.phones
    .map(
      (p) =>
        `<a style="color: ${ACCENT}; text-decoration: none;" href="tel:${escapeHtml(p.tel)}">${escapeHtml(p.display)}</a> <span style="color:#888;">(${escapeHtml(p.label)})</span>`,
    )
    .join("<br>\n      ")
  const contactEmail = SITE.contactEmail
  const nameDisplay =
    fields.debtorName && fields.debtorName !== PLACEHOLDER
      ? escapeHtml(fields.debtorName)
      : escapeHtml(PLACEHOLDER)
  const emailDisplay = fields.email
    ? escapeHtml(fields.email)
    : escapeHtml(PLACEHOLDER)

  return `
<div style="font-family: system-ui, sans-serif, Arial; font-size: 14px; color: #333333; max-width: 600px; margin: 0 auto; border: 1px solid #e0e0e0; border-radius: 8px; padding: 20px; background-color: #ffffff;">
  <div style="color: ${ACCENT}; font-size: 20px; font-weight: bold; margin-bottom: 20px; border-bottom: 2px solid ${ACCENT}; padding-bottom: 10px;">Dobrý den, děkujeme za Vaši zprávu!</div>
  <div style="margin-bottom: 25px;">Potvrzujeme, že Vaše ${fields.isCallback ? "žádost o zpětné volání" : "zpráva"} byla úspěšně přijata. Brzy se s Vámi spojíme.</div>
  ${
    !fields.isCallback
      ? `<div style="padding: 15px; background-color: #f7f7f7; border-radius: 6px; border: 1px solid #f4f8e6;">
    <div style="color: #2c3e50; font-size: 16px; font-weight: bold; margin-bottom: 10px;">SHRNUTÍ</div>
    <table style="width: 100%; border-collapse: collapse;" role="presentation">
      <tbody>
        <tr>
          <td style="padding: 5px 0; width: 45%; vertical-align: top;"><strong>Jméno / dlužník:</strong></td>
          <td style="padding: 5px 0; text-align: right;">${nameDisplay}</td>
        </tr>
        <tr>
          <td style="padding: 5px 0; vertical-align: top;"><strong>Vaše IČ:</strong></td>
          <td style="padding: 5px 0; text-align: right;">${escapeHtml(fields.ic)}</td>
        </tr>
        <tr>
          <td style="padding: 5px 0; vertical-align: top;"><strong>Adresa:</strong></td>
          <td style="padding: 5px 0; text-align: right;">${escapeHtml(fields.address)}</td>
        </tr>
        <tr>
          <td style="padding: 5px 0; vertical-align: top;"><strong>Telefon:</strong></td>
          <td style="padding: 5px 0; text-align: right;">${escapeHtml(fields.phoneDisplay || PLACEHOLDER)}</td>
        </tr>
        <tr>
          <td style="padding: 5px 0; vertical-align: top;"><strong>E-mail:</strong></td>
          <td style="padding: 5px 0; text-align: right;">${emailDisplay}</td>
        </tr>
        <tr>
          <td colspan="2" style="padding: 5px 0; border-top: 1px dashed #cccccc;"></td>
        </tr>
        <tr>
          <td style="padding: 5px 0; vertical-align: top;"><strong>Zpráva:</strong></td>
          <td style="padding: 5px 0; text-align: right; white-space: pre-wrap;">${escapeHtml(fields.dotaz)}</td>
        </tr>
      </tbody>
    </table>
  </div>`
      : ""
  }
  <div style="margin-top: 30px; padding: 15px; border-left: 4px solid ${ACCENT}; background-color: #f4f8e6; border-radius: 4px;">
    <h3 style="color: ${ACCENT}; margin-top: 0; font-size: 17px;">CO BUDE DÁL?</h3>
    <p>Vaši zprávu zpracujeme a ozveme se Vám s návrhem dalšího postupu.</p>
    <p style="margin: 10px 0 0 0; line-height: 1.5; font-weight: normal;">Obvykle se Vám ozveme do 1 pracovního dne (Po–Pá: 8:00 – 17:00).</p>
  </div>
  <div style="margin-top: 30px; padding-top: 15px; border-top: 1px dashed #cccccc;">
    <h4 style="margin-bottom: 10px; font-size: 15px; color: ${ACCENT};">Spěcháte, nebo máte dotazy?</h4>
    <p style="margin: 5px 0;">📞 Telefon:<br>
      ${phoneLines}
    </p>
    <p style="margin: 5px 0;">📧 E-mail: <a style="color: ${ACCENT}; text-decoration: none;" href="mailto:${escapeHtml(contactEmail)}">${escapeHtml(contactEmail)}</a></p>
  </div>
  <div style="margin-top: 30px;">
    <p style="margin: 0;">Těšíme se na spolupráci!</p>
    <p style="margin: 5px 0 0 0;">S pozdravem,</p>
    <p style="margin: 0; font-weight: bold; color: ${ACCENT};">${escapeHtml(SITE.signOff)}</p>
  </div>
</div>`.trim()
}

export function buildLeadEmails(params: LeadPayload & { ip: string }): BuiltLeadEmails {
  const callback = isCallbackOnly(params.source)
  const phoneTel = normalizePhoneForTel(params.phone)
  const phoneDisplay = formatPhoneDisplayForNotification(params.phone) || params.phone.trim()
  const debtorName = callback
    ? PLACEHOLDER
    : (params.debtorName?.trim() || params.name?.trim() || PLACEHOLDER)
  const email = (params.email ?? "").trim()
  const ic = callback ? PLACEHOLDER : (params.ic?.trim() || PLACEHOLDER)
  const address = callback ? PLACEHOLDER : (params.address?.trim() || PLACEHOLDER)
  const dotaz = callback
    ? "--- Pouze požadavek na zavolání ---"
    : (params.dotaz?.trim() || PLACEHOLDER)
  const sourceUrl = leadSourceUrl()
  const ip = params.ip.trim() || "neznámá"
  const pagePath = params.pagePath?.trim() || ""
  const sourceDisplay = pagePath ? `${sourceUrl}${pagePath}` : sourceUrl
  const domainTag = notifyDomainTag()

  const notifySubjectCore = callback
    ? `Callback – ${phoneDisplay}`
    : `Nový dotaz – ${debtorName !== PLACEHOLDER ? debtorName : phoneDisplay}`
  const notifySubject = `[${domainTag}] ${notifySubjectCore}`

  const notifyText = [
    `Zdroj: ${sourceDisplay}`,
    `Jméno dlužníka: ${debtorName}`,
    `IČ: ${ic}`,
    `Adresa: ${address}`,
    `Telefon: ${phoneDisplay}`,
    `E-mail: ${email || PLACEHOLDER}`,
    `Dotaz: ${dotaz}`,
    `IP adresa: ${ip}`,
  ].join("\n")

  const notifyHtml = buildNotifyHtml({
    source: sourceDisplay,
    debtorName,
    phoneTel: phoneTel || params.phone.trim(),
    phoneDisplay,
    email,
    ic,
    address,
    dotaz,
    ip,
  })

  const clientSubject = `Potvrzení přijetí zprávy – ${SITE.brandName}`
  const phonesText = SITE.phones.map((p) => p.display).join(" / ")
  const clientText = [
    "Dobrý den, děkujeme za Vaši zprávu!",
    "",
    `Potvrzujeme, že Vaše ${callback ? "žádost o zpětné volání" : "zpráva"} byla úspěšně přijata. Brzy se s Vámi spojíme.`,
    "",
    ...(callback
      ? []
      : [
          "SHRNUTÍ",
          `Jméno / dlužník: ${debtorName}`,
          `Vaše IČ: ${ic}`,
          `Adresa: ${address}`,
          `Telefon: ${phoneDisplay}`,
          `E-mail: ${email || PLACEHOLDER}`,
          `Zpráva: ${dotaz}`,
          "",
        ]),
    "Obvykle se Vám ozveme do 1 pracovního dne (Po–Pá: 8:00 – 17:00).",
    "",
    `Telefon: ${phonesText}`,
    `E-mail: ${SITE.contactEmail}`,
    "",
    "S pozdravem,",
    SITE.signOff,
  ].join("\n")

  const clientHtml = buildClientHtml({
    debtorName,
    ic,
    address,
    phoneDisplay,
    email,
    dotaz,
    isCallback: callback,
  })

  return {
    notifySubject,
    notifyText,
    notifyHtml,
    clientSubject,
    clientText,
    clientHtml,
    clientEmail: email,
    phoneTel: phoneTel || params.phone.trim(),
    phoneDisplay,
  }
}
