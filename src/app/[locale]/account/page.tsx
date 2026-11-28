import type { Metadata } from "next";
import AccountForm from "@/components/AccountForm";

export const instant = false;

export const metadata: Metadata = { robots: { index: false, follow: false } };

export default async function AccountPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return <AccountForm locale={locale} />;
}
