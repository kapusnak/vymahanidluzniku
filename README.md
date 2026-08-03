# Inkasní kancelář — vymahanidluzniku.cz

Moderní Next.js 16 přestavba legacy WordPress webu [vymahanidluzniku.cz](https://vymahanidluzniku.cz).
Jednostránkový informační web s kontaktním formulářem a telefonním popupem. Lead e-maily jdou přes Spacemail SMTP.

## Stack

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS v4
- Nodemailer → Spacemail (`mail.spacemail.com`)
- Hosting: Railway (Nixpacks, `next start`)

## Lokální vývoj

```bash
npm install
cp .env.example .env.local
# doplň SMTP_PASS a případně GA ID
npm run dev
```

Otevři [http://localhost:3000](http://localhost:3000).

## Formuláře

| Zdroj | Komponenta | Payload `source` |
|-------|------------|------------------|
| Kontaktní formulář (Pro dlužníky) | `ContactForm` | `dotaz` |
| Telefonní popup | `PhonePopup` | `popup` |

Pole kontaktního formuláře (shodná s legacy WP): jméno dlužníka, IČ, adresa, telefon, e-mail, dotaz.

Notifikace o leadech: `LEAD_NOTIFY_TO` (výchozí obě schránky `info@vymahanidluzniku.cz` a `inkaso.pohledavek@seznam.cz`).

## Deploy (Railway)

1. Připoj repo `kapusnak/vymahanidluzniku` k Railway service.
2. Nastav Variables dle `.env.example` (SMTP_*, LEAD_NOTIFY_TO, NEXT_PUBLIC_SITE_URL).
3. Custom domain `vymahanidluzniku.cz` + DNS (Vedos): ALIAS/CNAME na Railway.
4. Spacemail schránka `info@vymahanidluzniku.cz` + SMTP heslo.
5. Smoke test: kontaktní formulář + popup → e-mail na LEAD_NOTIFY_TO.

## Struktura

```
app/                  # stránky + /api/lead
components/           # UI (header, formuláře, popup, footer)
lib/                  # send-lead, lead-email, mailer, phone-420
public/images/        # logo, puzzle mark, QR
```

Legacy WordPress export (`wp-content/`) je lokální a není v gitu.
