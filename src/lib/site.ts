const DEFAULT_SITE_URL = "https://educorner.my.id";

function normalizeSiteUrl(rawUrl?: string): string {
  const value = (rawUrl || DEFAULT_SITE_URL).trim();
  return value.replace(/\/+$/, "");
}

export const SITE_URL = normalizeSiteUrl(process.env.NEXT_PUBLIC_BASE_URL);
export const SITE_NAME = "EduCorner";
export const SITE_FULL_NAME = "EduCorner: SahabatMimpi";
export const SITE_ALTERNATE_NAME = "SahabatMimpi";
export const SITE_ORG_FOUNDER = "KKN T31 Margo Lestari";
export const SITE_LOCALE = "id_ID";
export const SITE_LANG = "id-ID";
export const OG_IMAGE_PATH = "/og-image.png";
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;
