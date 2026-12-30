export function getCover(entry, fallback) {
  const blocks = entry.data.blocks ?? [];

  // 1. first photo block
  const firstPhoto = blocks.find((b) => b.type === "photo")?.image;

  // 2. first Markdown image in the old body or in a text block
  const allText = [entry.body, ...blocks.map((b) => b.text)].join("\n");
  const firstInText = allText.match(/!\[[^\]]*\]\(\s*<?([^)\s>]+)/)?.[1];

  // the chosen cover wins
  const url = entry.data.cover || firstPhoto || firstInText;

  if (!url) return fallback;

  // ask Cloudinary for a smaller version
  return url.replace("/upload/", "/upload/c_limit,w_900,q_auto,f_auto/");
}