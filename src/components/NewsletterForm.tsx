"use client";

import { useState } from "react";
import { Mail } from "lucide-react";
import type { Locale } from "@/lib/constants";
import { t } from "@/lib/i18n";

export default function NewsletterForm({ locale }: { locale: Locale }) {
  const [done, setDone] = useState(false);
  return (
    <form
      className="rounded-2xl bg-brand-50 p-8 text-center"
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
      }}
    >
      <Mail className="mx-auto h-8 w-8 text-brand-600" />
      <h2 className="mt-2 text-2xl font-bold text-gray-900">{t(locale, "newsletter_title")}</h2>
      <p className="mt-1 text-gray-600">{t(locale, "newsletter_subtitle")}</p>
      {done ? (
        <p className="mt-4 font-semibold text-teal-700">{t(locale, "newsletter_done")}</p>
      ) : (
        <div className="mx-auto mt-4 flex max-w-md gap-2">
          <input
            type="email"
            required
            placeholder={t(locale, "newsletter_placeholder")}
            className="w-full rounded-full border px-4 py-2.5 text-sm outline-none focus:border-brand-500"
          />
          <button type="submit" className="shrink-0 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-700">
            {t(locale, "newsletter_button")}
          </button>
        </div>
      )}
      <p className="mt-3 text-xs text-gray-500">
        {locale === "vi"
          ? "Form demo Phase 1 — chưa lưu email thật. Cần Supabase để lưu danh sách."
          : "Phase 1 demo form — emails are not stored yet. Supabase is needed to save the list."}
      </p>
    </form>
  );
}
