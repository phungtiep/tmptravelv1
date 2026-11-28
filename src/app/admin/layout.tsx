import type { ReactNode } from "react";
import Link from "next/link";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3">
          <Link href="/admin" className="text-lg font-extrabold text-brand-700">
            TMP Travel · Admin
          </Link>
          <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-800">
            DEMO
          </span>
          <Link href="/en" className="ml-auto text-sm font-semibold text-gray-600 hover:text-brand-600">
            View site →
          </Link>
        </div>
      </header>
      {children}
    </div>
  );
}
