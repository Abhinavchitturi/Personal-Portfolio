export type DemoKind = "video" | "youtube" | "vimeo" | "site";

export function demoKind(url: string): DemoKind | null {
  if (!url) return null;
  if (/\.(mp4|webm|mov|m4v)(\?|#|$)/i.test(url) || url.includes(".blob.vercel-storage.com")) return "video";
  if (/youtu\.?be/.test(url)) return "youtube";
  if (/vimeo\.com/.test(url)) return "vimeo";
  return "site";
}
