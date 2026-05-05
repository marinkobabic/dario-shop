import { PRODUCT_IMAGES } from "../data/productImages";

let API_IMAGES: Record<string, string> = {};

export function setImageCatalog(images: Record<string, string>) {
  API_IMAGES = images || {};
}

export function imageSrc(ref?: string) {
  if (!ref) return "";
  if (
    typeof ref === "string" &&
    (ref.startsWith("data:") ||
      ref.startsWith("http://") ||
      ref.startsWith("https://") ||
      ref.startsWith("/"))
  ) {
    return ref;
  }
  return API_IMAGES[ref] || PRODUCT_IMAGES[ref] || "";
}
