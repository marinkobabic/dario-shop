import de from "./shop/de.json";
import en from "./shop/en.json";
import hr from "./shop/hr.json";

export const SHOP_LOCALES = {
  EN: en,
  DE: de,
  HR: hr,
} as const;

export type ShopLocaleCode = keyof typeof SHOP_LOCALES;
