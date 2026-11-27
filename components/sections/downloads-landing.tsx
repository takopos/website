import {
  ChefHat,
  Clock3,
  Download,
  MonitorSmartphone,
  Nfc,
  Receipt,
  TabletSmartphone,
  type LucideIcon,
} from "lucide-react";
import { getTranslations } from "next-intl/server";

import { BookingTrigger } from "@/components/booking/booking-trigger";
import { Button } from "@/components/ui/button";
import { tposApps } from "@/data/tpos-apps";
import { Link } from "@/i18n/navigation";
import {
  getLatestAppReleases,
  type AppReleaseSnapshot,
} from "@/lib/app-releases";
import { getFaqPageJsonLd, serializeJsonLd } from "@/lib/seo";

const iconMap: Record<(typeof tposApps)[number]["icon"], LucideIcon> = {
  MonitorSmartphone,
  TabletSmartphone,
  ChefHat,
  Nfc,
  Clock3,
  Receipt,
};

const faqKeys = ["q1", "q2", "q3"] as const;

function formatVersion(release: AppReleaseSnapshot): string {
  if (release.versionName && release.versionCode > 0) {
    return `v${release.versionName} (${release.versionCode})`;
  }
  if (release.versionName) return `v${release.versionName}`;
  if (release.versionCode > 0) return String(release.versionCode);
  return "";
}

export async function DownloadsLanding() {
  const t = await getTranslations("downloadsPage");
  const tCta = await getTranslations("cta");
  const releases = await getLatestAppReleases();
  const byId = new Map(releases.map((r) => [r.appId, r]));

  const faqs = faqKeys.map((key) => ({
    question: t(`faqs.${key}.q`),
    answer: t(`faqs.${key}.a`),
  }));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(getFaqPageJsonLd(faqs)),
        }}
      />

      <section className="border-b border-border/70">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <h1 className="max-w-3xl font-heading text-4xl leading-[1.15] font-semibold tracking-tight text-balance text-foreground sm:text-5xl">
            {t("h1")}
          </h1>
          <p className="mt-5 max-w-[65ch] text-base leading-relaxed text-muted-foreground sm:text-lg">
            {t("lead")}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <BookingTrigger
              label={tCta("bookDemo")}
              size="lg"
              className="h-11 px-5 text-sm active:translate-y-px"
            />
            <Button
              nativeButton={false}
              render={<Link href="/tpos-ai" />}
              variant="outline"
              size="lg"
              className="h-11 px-5 text-sm active:translate-y-px"
            >
              {t("seeTposAi")}
            </Button>
          </div>
          <p className="mt-6 text-xs text-muted-foreground">{t("autoUpdateNote")}</p>
        </div>
      </section>

      <section className="bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <ul className="divide-y divide-border/80 border-y border-border/80">
            {tposApps.map((app) => {
              const release = byId.get(app.id);
              const Icon = iconMap[app.icon];
              const available = release?.available === true;
              const versionLabel = release ? formatVersion(release) : "";

              return (
                <li
                  key={app.id}
                  id={app.id}
                  className="grid gap-5 py-8 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:items-start sm:gap-8"
                >
                  <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="size-5" aria-hidden />
                  </div>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h2 className="font-heading text-xl font-semibold text-foreground sm:text-2xl">
                        {t(`apps.${app.id}.name`)}
                      </h2>
                      {versionLabel ? (
                        <span className="text-sm font-medium text-primary">
                          {versionLabel}
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-muted-foreground">
                      {t(`apps.${app.id}.summary`)}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-foreground/85">
                      {t(`apps.${app.id}.fit`)}
                    </p>
                    {available && release?.releaseNotes ? (
                      <p className="mt-3 max-w-[65ch] text-xs leading-relaxed text-muted-foreground">
                        <span className="font-medium text-foreground/80">
                          {t("releaseNotesLabel")}
                          {": "}
                        </span>
                        {release.releaseNotes}
                      </p>
                    ) : null}
                    {available && release?.sha256 ? (
                      <p className="mt-2 break-all font-mono text-[11px] text-muted-foreground">
                        SHA-256: {release.sha256}
                      </p>
                    ) : null}
                    {!available ? (
                      <p className="mt-3 text-sm text-muted-foreground">
                        {t("comingSoon")}
                      </p>
                    ) : null}
                  </div>

                  <div className="sm:pt-1">
                    {available && release?.downloadUrl ? (
                      <Button
                        nativeButton={false}
                        render={
                          <a
                            href={release.downloadUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            download
                          />
                        }
                        className="active:translate-y-px"
                      >
                        <Download className="size-4" aria-hidden />
                        {t("downloadApk")}
                      </Button>
                    ) : (
                      <Button disabled variant="outline">
                        {t("unavailable")}
                      </Button>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="border-t border-border/70 bg-[#f3f2f1] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-semibold text-foreground sm:text-3xl">
            {t("faqTitle")}
          </h2>
          <dl className="mt-10 max-w-3xl divide-y divide-border/80 border-y border-border/80">
            {faqKeys.map((key) => (
              <div key={key} className="py-6">
                <dt className="font-heading text-lg font-semibold text-foreground">
                  {t(`faqs.${key}.q`)}
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {t(`faqs.${key}.a`)}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
