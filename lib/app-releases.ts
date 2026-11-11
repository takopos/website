import { TPOS_APP_IDS, type TposAppId } from "@/data/tpos-apps";

const DEFAULT_API_BASE = "https://api.tpos.com.tw";
/** Revalidate latest APK links every 5 minutes. */
export const APP_RELEASE_REVALIDATE_SECONDS = 300;

export type AppReleaseCheck = {
  appId: TposAppId;
  appDisplayName: string;
  currentVersionCode: number;
  latestVersionName: string;
  latestVersionCode: number;
  downloadUrl: string;
  releaseNotes: string;
  updateAvailable: boolean;
};

export type AppReleaseSnapshot = {
  appId: TposAppId;
  appDisplayName: string;
  versionName: string;
  versionCode: number;
  downloadUrl: string;
  releaseNotes: string;
  sha256: string | null;
  available: boolean;
  fetchedAt: string;
  error?: string;
};

function apiBase(): string {
  return (
    process.env.TPOS_API_BASE_URL?.replace(/\/$/, "") ||
    process.env.NEXT_PUBLIC_TPOS_API_BASE_URL?.replace(/\/$/, "") ||
    DEFAULT_API_BASE
  );
}

function extractSha256(notes: string): string | null {
  const match = notes.match(/SHA-256:\s*([a-fA-F0-9]{64})/);
  return match?.[1] ?? null;
}

function stripSha256Line(notes: string): string {
  return notes
    .replace(/\n?SHA-256:\s*[a-fA-F0-9]{64}\s*/g, "\n")
    .trim();
}

async function fetchOne(appId: TposAppId): Promise<AppReleaseSnapshot> {
  const fetchedAt = new Date().toISOString();
  const url = `${apiBase()}/api/v1/pos/app-releases/check?appId=${encodeURIComponent(appId)}&versionCode=0`;

  try {
    const res = await fetch(url, {
      next: { revalidate: APP_RELEASE_REVALIDATE_SECONDS },
      headers: { Accept: "application/json" },
    });
    if (!res.ok) {
      return {
        appId,
        appDisplayName: appId,
        versionName: "",
        versionCode: 0,
        downloadUrl: "",
        releaseNotes: "",
        sha256: null,
        available: false,
        fetchedAt,
        error: `HTTP ${res.status}`,
      };
    }

    const data = (await res.json()) as AppReleaseCheck;
    const downloadUrl = (data.downloadUrl || "").trim();
    const versionName = (data.latestVersionName || "").trim();
    const versionCode = Number(data.latestVersionCode) || 0;
    const notes = data.releaseNotes || "";
    const available = Boolean(downloadUrl) && versionCode > 0;

    return {
      appId,
      appDisplayName: data.appDisplayName || appId,
      versionName,
      versionCode,
      downloadUrl,
      releaseNotes: stripSha256Line(notes),
      sha256: extractSha256(notes),
      available,
      fetchedAt,
    };
  } catch (error) {
    return {
      appId,
      appDisplayName: appId,
      versionName: "",
      versionCode: 0,
      downloadUrl: "",
      releaseNotes: "",
      sha256: null,
      available: false,
      fetchedAt,
      error: error instanceof Error ? error.message : "fetch failed",
    };
  }
}

/** Latest published APK for every known TPOS AI app (cached). */
export async function getLatestAppReleases(): Promise<AppReleaseSnapshot[]> {
  return Promise.all(TPOS_APP_IDS.map((id) => fetchOne(id)));
}
