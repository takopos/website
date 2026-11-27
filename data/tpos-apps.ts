/**
 * TPOS AI native apps shown on the public download center.
 * Latest APK URLs come from the public OTA check API (auto-updated when ops publishes).
 */
export const TPOS_APP_IDS = [
  "tpos-host",
  "tpos-handheld",
  "tpos-kds",
  "tpos-rfid-kitchen",
  "tpos-attendance",
  "tpos-einvoice",
] as const;

export type TposAppId = (typeof TPOS_APP_IDS)[number];

export type TposAppMeta = {
  id: TposAppId;
  /** Icon hint for Lucide */
  icon:
    | "MonitorSmartphone"
    | "TabletSmartphone"
    | "ChefHat"
    | "Nfc"
    | "Clock3"
    | "Receipt";
  platform: "android";
};

export const tposApps: readonly TposAppMeta[] = [
  { id: "tpos-host", icon: "MonitorSmartphone", platform: "android" },
  { id: "tpos-handheld", icon: "TabletSmartphone", platform: "android" },
  { id: "tpos-kds", icon: "ChefHat", platform: "android" },
  { id: "tpos-rfid-kitchen", icon: "Nfc", platform: "android" },
  { id: "tpos-attendance", icon: "Clock3", platform: "android" },
  { id: "tpos-einvoice", icon: "Receipt", platform: "android" },
] as const;

export const downloadsSection = {
  id: "downloads",
} as const;
