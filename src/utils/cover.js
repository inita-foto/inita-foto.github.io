export function getCover(entry, fallback) {
  // finds the first Markdown image: ![alt](url)
 const firstPhoto = entry.data.blocks?.find((b) => b.type === "photo")?.image;
const url = entry.data.cover || firstPhoto || firstInText;

  if (!url) return fallback;

  // ask Cloudinary for a smaller version
  return url.replace("/upload/", "/upload/c_limit,w_900,q_auto,f_auto/");
}