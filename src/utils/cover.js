export function getCover(entry, fallback) {
  // finds the first Markdown image: ![alt](url)
  const firstInText = entry.body?.match(/!\[[^\]]*\]\(\s*<?([^)\s>]+)/)?.[1];
  const url = entry.data.cover || firstInText;

  if (!url) return fallback;

  // ask Cloudinary for a smaller version
  return url.replace("/upload/", "/upload/c_limit,w_900,q_auto,f_auto/");
}