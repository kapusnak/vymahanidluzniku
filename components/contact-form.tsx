"use client"

import { useState } from "react"
import Link from "next/link"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm, Controller, type FieldErrors } from "react-hook-form"
import { z } from "zod"
import { Check, Loader2, Lock } from "lucide-react"
import { toast } from "sonner"

import { PhoneDigitsInput } from "@/components/phone-digits-input"
import { sendLead } from "@/lib/send-lead"
import { toFullPhone } from "@/lib/phone-420"
import { cn } from "@/lib/utils"

const inputClass =
  "h-12 w-full rounded-xl border-0 bg-white px-4 text-base text-[var(--color-foreground)] shadow-[0_0_0_1px_rgba(17,17,17,0.1)] outline-none transition-[box-shadow] focus:shadow-[0_0_0_2px_var(--color-primary)]"

const phoneInputWrapperClass =
  "h-12 w-full rounded-xl border-0 bg-white px-4 text-base text-[var(--color-foreground)] shadow-[0_0_0_1px_rgba(17,17,17,0.1)] outline-none transition-[box-shadow] focus-within:shadow-[0_0_0_2px_var(--color-primary)]"

const textareaClass =
  "min-h-[120px] w-full resize-y rounded-xl border-0 bg-white px-4 py-3 text-base text-[var(--color-foreground)] shadow-[0_0_0_1px_rgba(17,17,17,0.1)] outline-none transition-[box-shadow] focus:shadow-[0_0_0_2px_var(--color-primary)]"

const contactFormSchema = z
  .object({
    debtorName: z.string(),
    ic: z.string(),
    address: z.string(),
    phoneDigits: z.string(),
    email: z.string(),
    dotaz: z.string(),
  })
  .superRefine((data, ctx) => {
    if (data.debtorName.trim().length < 2) {
      ctx.addIssue({ code: "custom", message: "Zadejte jméno dlužníka.", path: ["debtorName"] })
    }
    if (data.ic.trim().length < 2) {
      ctx.addIssue({ code: "custom", message: "Zadejte vaše IČ.", path: ["ic"] })
    }
    if (data.address.trim().length < 3) {
      ctx.addIssue({ code: "custom", message: "Zadejte adresu.", path: ["address"] })
    }
    if (toFullPhone(data.phoneDigits) === "") {
      ctx.addIssue({
        code: "custom",
        message: "Zadejte platné telefonní číslo (9 číslic).",
        path: ["phoneDigits"],
      })
    }
    if (!z.string().email().safeParse(data.email).success) {
      ctx.addIssue({ code: "custom", message: "Zadejte platný e-mail.", path: ["email"] })
    }
    if (data.dotaz.trim().length < 5) {
      ctx.addIssue({ code: "custom", message: "Napište prosím svou zprávu.", path: ["dotaz"] })
    }
  })

type ContactFormValues = z.infer<typeof contactFormSchema>

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle")

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      debtorName: "",
      ic: "",
      address: "",
      phoneDigits: "",
      email: "",
      dotaz: "",
    },
    mode: "onSubmit",
    reValidateMode: "onSubmit",
  })

  const onSubmit = async (values: ContactFormValues) => {
    if (status === "success") return
    const phone = toFullPhone(values.phoneDigits)
    if (!phone) return
    setStatus("sending")
    try {
      await sendLead({
        source: "dotaz",
        phone,
        email: values.email.trim(),
        debtorName: values.debtorName.trim(),
        name: values.debtorName.trim(),
        ic: values.ic.trim(),
        address: values.address.trim(),
        dotaz: values.dotaz.trim(),
      })
      setStatus("success")
      toast.success("Děkujeme za zprávu", {
        id: "contact-form-success",
        description: "Brzy vás budeme kontaktovat. Zkontrolujte prosím i složku s nevyžádanou poštou.",
        duration: 5000,
      })
      form.reset()
    } catch (e) {
      setStatus("error")
      const hint = e instanceof Error ? e.message.trim() : ""
      toast.error("Odeslání se nepovedlo", {
        id: "contact-form-error",
        description:
          hint.length > 0 && hint.length <= 220
            ? hint
            : "Zkuste to prosím znovu nebo nás kontaktujte telefonicky.",
        duration: 9000,
      })
    }
  }

  const requiredStar = <span className="text-red-600">*</span>

  const onInvalid = (errors: FieldErrors<ContactFormValues>) => {
    const first =
      errors.debtorName?.message ||
      errors.ic?.message ||
      errors.address?.message ||
      errors.phoneDigits?.message ||
      errors.email?.message ||
      errors.dotaz?.message
    toast.error("Zkontrolujte formulář", {
      id: "contact-invalid",
      description: typeof first === "string" ? first : "Některá povinná pole nejsou vyplněna správně.",
      duration: 6500,
    })
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit, onInvalid)} className="mx-auto w-full space-y-4">
      <div>
        <label htmlFor="debtor-name" className="mb-1.5 block text-body font-medium text-[var(--color-foreground)]">
          Jméno dlužníka {requiredStar}
        </label>
        <input id="debtor-name" autoComplete="name" className={inputClass} {...form.register("debtorName")} />
        {form.formState.errors.debtorName && (
          <p className="mt-1 text-sm text-red-600">{form.formState.errors.debtorName.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="debtor-ic" className="mb-1.5 block text-body font-medium text-[var(--color-foreground)]">
          Vaše IČ {requiredStar}
        </label>
        <input
          id="debtor-ic"
          inputMode="numeric"
          className={inputClass}
          {...form.register("ic")}
        />
        {form.formState.errors.ic && (
          <p className="mt-1 text-sm text-red-600">{form.formState.errors.ic.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="debtor-address" className="mb-1.5 block text-body font-medium text-[var(--color-foreground)]">
          Vaše adresa {requiredStar}
        </label>
        <input
          id="debtor-address"
          autoComplete="street-address"
          className={inputClass}
          {...form.register("address")}
        />
        {form.formState.errors.address && (
          <p className="mt-1 text-sm text-red-600">{form.formState.errors.address.message}</p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="debtor-phone" className="mb-1.5 block text-body font-medium text-[var(--color-foreground)]">
            Váš telefon {requiredStar}
          </label>
          <Controller
            name="phoneDigits"
            control={form.control}
            render={({ field }) => (
              <PhoneDigitsInput
                id="debtor-phone"
                className={phoneInputWrapperClass}
                inputClassName="placeholder:text-[var(--color-muted)]"
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
              />
            )}
          />
          {form.formState.errors.phoneDigits && (
            <p className="mt-1 text-sm text-red-600">{form.formState.errors.phoneDigits.message}</p>
          )}
        </div>
        <div>
          <label htmlFor="debtor-email" className="mb-1.5 block text-body font-medium text-[var(--color-foreground)]">
            Váš e-mail {requiredStar}
          </label>
          <input
            id="debtor-email"
            type="email"
            autoComplete="email"
            className={inputClass}
            {...form.register("email")}
          />
          {form.formState.errors.email && (
            <p className="mt-1 text-sm text-red-600">{form.formState.errors.email.message}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="debtor-dotaz" className="mb-1.5 block text-body font-medium text-[var(--color-foreground)]">
          Zpráva {requiredStar}
        </label>
        <textarea id="debtor-dotaz" className={textareaClass} {...form.register("dotaz")} />
        {form.formState.errors.dotaz && (
          <p className="mt-1 text-sm text-red-600">{form.formState.errors.dotaz.message}</p>
        )}
      </div>

      <p className="text-center text-xs leading-snug text-[var(--color-muted)]">
        Odesláním souhlasíte se zpracováním osobních údajů dle{" "}
        <Link
          href="/ochrana-osobnich-udaju"
          className="italic text-[var(--color-primary)] underline-offset-2 hover:underline"
        >
          zásad ochrany osobních údajů
        </Link>
        .
      </p>

      <button
        type="submit"
        disabled={status === "sending" || status === "success"}
        aria-busy={status === "sending"}
        className={cn(
          "flex h-12 min-h-[48px] w-full items-center justify-center gap-2 rounded-xl text-base font-semibold transition-all disabled:pointer-events-none",
          status === "success"
            ? "border-2 border-[var(--color-primary)]/20 bg-[var(--color-primary)]/[0.07] text-[var(--color-primary)] shadow-none"
            : "bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-hover)] disabled:opacity-[0.65]",
        )}
      >
        {status === "sending" ? (
          <>
            <Loader2 className="h-5 w-5 shrink-0 animate-spin" aria-hidden />
            Odesílám…
          </>
        ) : status === "success" ? (
          <>
            <Check className="h-5 w-5 shrink-0 stroke-[2.5]" aria-hidden />
            Odesláno
          </>
        ) : (
          "Odeslat"
        )}
      </button>

      <div className="flex items-center justify-center gap-1.5 text-center text-xs text-[var(--color-muted)]">
        <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden />
        <span>Vaše data jsou v bezpečí. Diskrétně. Odpovídáme obratem.</span>
      </div>
    </form>
  )
}
