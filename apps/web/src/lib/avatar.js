export function getAvatarUrl(uri) {
  if (!uri || !uri.startsWith("dicebear://")) return uri ?? "";

  const [style, query = ""] = uri.slice("dicebear://".length).split("?");
  const options = new URLSearchParams(query);
  options.set("backgroundColor", "transparent");

  return `https://api.dicebear.com/7.x/${encodeURIComponent(style)}/svg?${options.toString()}`;
}
