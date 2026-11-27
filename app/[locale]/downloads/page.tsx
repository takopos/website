import { getTranslations, setRequestLocale } from "next-intl/server";
import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";

import { DownloadsLanding } from "@/components/sections/downloads-landing";
import { routing, type AppLocale } from "@/i18n/routing";
import { createPageMetadata } from "@/lib/seo";

export const revalidate = 300;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = (hasLocale(routing.locales, raw)
    ? raw
    : routing.defaultLocale) as AppLocale;
  const t = await getTranslations({ locale, namespace: "downloadsPage" });
  return createPageMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    path: "/downloads",
    locale,
    absoluteTitle: true,
    keywords: [
      "TPOS AI 下載",
      "TPOS 主收銀",
      "TPOS 副收銀",
      "TPOS KDS",
      "TPOS 廚房 RFID",
      "TPOS 打卡",
      "餐飲 POS APK",
      "TAKOPOS",
    ],
  });
}

export default async function DownloadsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!hasLocale(routing.locales, raw)) notFound();
  setRequestLocale(raw);
  return <DownloadsLanding />;
}
