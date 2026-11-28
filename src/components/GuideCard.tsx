import Image from "next/image";
import Link from "next/link";
import { BookOpen, Clock, MapPin } from "lucide-react";
import type { Locale } from "@/lib/constants";
import { GUIDE_CATEGORIES, guideTitle, guideUrl, type Guide } from "@/lib/data/guides";
import { t } from "@/lib/i18n";
import { Badge } from "./ui";

/**
 * Klook-style guide card: 16:10 cover, category badge, destination +
 * reading time, 2-line clamped title, excerpt. All content is original
 * TMP Travel writing — never copied from any other site.
 */
export default function GuideCard({ guide, locale }: { guide: Guide; locale: Locale }) {
  const cat = GUIDE_CATEGORIES.find((c) => c.id === guide.category);
  const url = guideUrl(guide, locale);
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-gray-300 hover:shadow-xl">
      <Link href={url} className="relative block aspect-[16/10] overflow-hidden bg-gray-100" aria-label={guideTitle(guide, locale)}>
        <Image
          src={guide.cover}
          alt={locale === "vi" ? guide.coverAltVi : guide.coverAltEn}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition duration-500 group-hover:scale-110"
        />
        <span className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          <Badge tone="brand" className="bg-white/95 shadow-sm">
            {locale === "vi" ? cat?.vi : cat?.en}
          </Badge>
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <p className="flex items-center gap-3 text-xs font-medium text-gray-500">
          <span className="flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-brand-600" />
            {locale === "vi" ? guide.destinationVi : guide.destinationEn}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {guide.readingMinutes} {t(locale, "guides_min_read")}
          </span>
        </p>
        <h3 className="mt-2 line-clamp-2 min-h-[2.6em] text-[15px] font-bold leading-snug text-gray-900">
          <Link href={url} className="hover:text-brand-600">
            {guideTitle(guide, locale)}
          </Link>
        </h3>
        <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-gray-600">
          {locale === "vi" ? guide.excerptVi : guide.excerptEn}
        </p>
        <p className="mt-3 flex items-center gap-1.5 text-xs font-bold text-brand-600">
          <BookOpen className="h-3.5 w-3.5" />
          {locale === "vi" ? "Đọc bài" : "Read the guide"}
        </p>
      </div>
    </article>
  );
}
