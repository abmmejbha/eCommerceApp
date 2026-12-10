// Backend (Express) base URL.
// Server components read it directly; client components get it through the
// NEXT_PUBLIC_ prefix (needed so <Image> can build product image URLs).
// `API_URL` is still supported as a server-only fallback.
export const API = process.env.NEXT_PUBLIC_API_URL || process.env.API_URL;

export function imageUrl(image) {
  if (!image) return "";
  return image.startsWith("http") ? image : `${API}${image}`;
}

// Fetch JSON from the backend inside a server component. Never throws.
export async function getJson(path, fallback, revalidate = 60) {
  try {
    const res = await fetch(`${API}${path}`, { next: { revalidate } });
    return res.ok ? await res.json() : fallback;
  } catch {
    return fallback;
  }
}
