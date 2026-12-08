export const API = process.env.API_URL;

export function imageUrl(image) {
  if (!image) return "";
  return image.startsWith("http") ? image : `${API}${image}`;
}