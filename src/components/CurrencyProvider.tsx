"use client";

import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";
import { formatPrice } from "@/lib/format";
import type { Currency, Locale } from "@/lib/constants";

interface CurrencyCtx {
  currency: Currency;
  setCurrency: (c: Currency) => void;
}

const Ctx = createContext<CurrencyCtx>({ currency: "VND", setCurrency: () => {} });

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrencyState] = useState<Currency>(() => {
    if (typeof window === "undefined") return "VND";
    try {
      return window.localStorage.getItem("tmp-currency") === "USD" ? "USD" : "VND";
    } catch {
      return "VND";
    }
  });
  const setCurrency = (c: Currency) => {
    setCurrencyState(c);
    try {
      window.localStorage.setItem("tmp-currency", c);
    } catch {
      /* ignore */
    }
  };
  return <Ctx.Provider value={{ currency, setCurrency }}>{children}</Ctx.Provider>;
}

export function useCurrency(): CurrencyCtx {
  return useContext(Ctx);
}

/** Price rendered in the visitor's chosen display currency. */
export function Price({
  vnd,
  locale,
  className,
}: {
  vnd: number | null | undefined;
  locale: Locale;
  className?: string;
}) {
  const { currency } = useCurrency();
  return <span className={className}>{formatPrice(vnd, currency, locale)}</span>;
}
