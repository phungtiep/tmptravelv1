"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { CalendarDays, MapPin, Search, Users } from "lucide-react";
import type { Locale } from "@/lib/constants";
import { DESTINATIONS } from "@/lib/data/products";
import { t } from "@/lib/i18n";
import { analytics } from "@/lib/analytics";

/** Smart search bar: keyword + destination suggestions + date + guests. */
export default function SearchBar({ locale }: { locale: Locale }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [destination, setDestination] = useState("all");
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState(2);
  const [showSuggest, setShowSuggest] = useState(false);

  const suggestions = DESTINATIONS.filter((d) =>
    (locale === "vi" ? d.nameVi : d.nameEn).toLowerCase().includes(q.toLowerCase()),
  ).slice(0, 5);

  const go = (query?: string) => {
    const params = new URLSearchParams();
    const term = (query ?? q).trim();
    if (term) params.set("q", term);
    if (destination !== "all") params.set("destination", destination);
    if (date) params.set("date", date);
    if (guests) params.set("guests", String(guests));
    if (term) analytics.search(term);
    router.push(`/${locale}/tours?${params.toString()}`);
  };

  return (
    <div className="relative rounded-2xl bg-white p-3 shadow-xl">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          go();
        }}
        className="grid gap-2 md:grid-cols-[1fr_180px_160px_110px_auto]"
      >
        <label className="relative flex items-center gap-2 rounded-xl border px-3 py-2.5">
          <Search className="h-4 w-4 shrink-0 text-gray-400" />
          <input
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setShowSuggest(true);
            }}
            onFocus={() => setShowSuggest(true)}
            onBlur={() => setTimeout(() => setShowSuggest(false), 150)}
            placeholder={t(locale, "search_placeholder")}
            className="w-full text-sm outline-none"
            aria-label="Search"
          />
          {showSuggest && q.trim() && suggestions.length > 0 ? (
            <ul className="absolute left-0 right-0 top-full z-10 mt-1 overflow-hidden rounded-xl border bg-white shadow-lg">
              {suggestions.map((d) => (
                <li key={d.id}>
                  <button
                    type="button"
                    onMouseDown={() => {
                      setDestination(d.id);
                      go(locale === "vi" ? d.nameVi : d.nameEn);
                    }}
                    className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm hover:bg-brand-50"
                  >
                    <MapPin className="h-4 w-4 text-brand-600" />
                    {locale === "vi" ? d.nameVi : d.nameEn}
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
        </label>
        <label className="flex items-center gap-2 rounded-xl border px-3 py-2.5">
          <MapPin className="h-4 w-4 shrink-0 text-gray-400" />
          <select
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            className="w-full bg-transparent text-sm outline-none"
            aria-label="Destination"
          >
            <option value="all">{locale === "vi" ? "Mọi điểm đến" : "All destinations"}</option>
            {DESTINATIONS.map((d) => (
              <option key={d.id} value={d.id}>
                {locale === "vi" ? d.nameVi : d.nameEn}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col justify-center gap-0.5 rounded-xl border px-3 py-1.5">
          <span className="text-[11px] font-semibold leading-none text-gray-400">{t(locale, "date")}</span>
          <span className="relative flex items-center gap-2">
            <CalendarDays className="h-4 w-4 shrink-0 text-gray-400" />
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full bg-transparent text-sm outline-none"
              aria-label="Date"
            />
            {!date ? (
              <span className="pointer-events-none absolute inset-y-0 left-6 flex items-center text-sm text-gray-400">
                {locale === "vi" ? "Chọn ngày" : "Select a date"}
              </span>
            ) : null}
          </span>
        </label>
        <label className="flex flex-col justify-center gap-0.5 rounded-xl border px-3 py-1.5">
          <span className="text-[11px] font-semibold leading-none text-gray-400">{t(locale, "guests")}</span>
          <span className="flex items-center gap-2">
            <Users className="h-4 w-4 shrink-0 text-gray-400" />
            <input
              type="number"
              min={1}
              max={45}
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value) || 1)}
              className="w-full bg-transparent text-sm outline-none"
              aria-label="Guests"
            />
          </span>
        </label>
        <button
          type="submit"
          className="rounded-xl bg-cta-500 px-6 py-2.5 text-sm font-bold text-white hover:bg-cta-600"
        >
          {t(locale, "search_button")}
        </button>
      </form>
    </div>
  );
}
