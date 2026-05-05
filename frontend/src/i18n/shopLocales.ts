import de from "./shop/de.json";
import en from "./shop/en.json";
import hr from "./shop/hr.json";
import sr from "./shop/sr.json";

export const SHOP_LOCALES = {
  EN: en,
  DE: de,
  HR: hr,
  SR: sr,
} as const;

export type ShopLocaleCode = keyof typeof SHOP_LOCALES;
