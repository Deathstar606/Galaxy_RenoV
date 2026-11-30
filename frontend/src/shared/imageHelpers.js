import { baseUrl } from "./baseurl";

export function resolveImageUrl(imgPath) {
  if (!imgPath) return "";
  if (/^(https?:)?\/\//i.test(imgPath) || imgPath.startsWith("data:") || imgPath.startsWith("blob:")) {
    return imgPath;
  }
  const normalized = imgPath.replace(/\\/g, "/").replace(/^\/+/, "");
  return baseUrl + normalized;
}
