export const TARGET_URL = "https://www.forbes.com/billionaires/";

const INSTAGRAM_BROWSER = /Instagram/i;
const FACEBOOK_BROWSER = /FBAN|FBAV|FB_IAB|FBCR/i;
const IOS_DEVICE = /iPhone|iPad|iPod/i;
const ANDROID_DEVICE = /Android/i;

export type LaunchKind =
  | "instagram-ios"
  | "instagram-android"
  | "facebook-ios"
  | "facebook-android"
  | "regular-browser";

export type LaunchPlan = {
  kind: LaunchKind;
  url: string;
};

function buildAndroidIntent(
  targetUrl: string,
  packageName?: string,
): string {
  const target = new URL(targetUrl);
  const scheme = target.protocol.replace(":", "");
  const path = `${target.host}${target.pathname}${target.search}${target.hash}`;
  const packagePart = packageName ? `package=${packageName};` : "";

  return (
    `intent://${path}` +
    `#Intent;scheme=${scheme};action=android.intent.action.VIEW;` +
    packagePart +
    `S.browser_fallback_url=${encodeURIComponent(targetUrl)};end`
  );
}

function buildSafariUrl(targetUrl: string): string {
  return targetUrl.replace(/^https?:\/\//i, "x-safari-https://");
}

export function createLaunchPlan(
  userAgent: string,
  targetUrl = TARGET_URL,
): LaunchPlan {
  const isInstagram = INSTAGRAM_BROWSER.test(userAgent);
  const isFacebook = FACEBOOK_BROWSER.test(userAgent);

  if (isInstagram && IOS_DEVICE.test(userAgent)) {
    return {
      kind: "instagram-ios",
      url: `instagram://extbrowser/?url=${encodeURIComponent(targetUrl)}`,
    };
  }

  if (isInstagram && ANDROID_DEVICE.test(userAgent)) {
    return {
      kind: "instagram-android",
      url: buildAndroidIntent(targetUrl),
    };
  }

  if (isFacebook && IOS_DEVICE.test(userAgent)) {
    return {
      kind: "facebook-ios",
      url: buildSafariUrl(targetUrl),
    };
  }

  if (isFacebook && ANDROID_DEVICE.test(userAgent)) {
    return {
      kind: "facebook-android",
      url: buildAndroidIntent(targetUrl, "com.android.chrome"),
    };
  }

  return {
    kind: "regular-browser",
    url: targetUrl,
  };
}
