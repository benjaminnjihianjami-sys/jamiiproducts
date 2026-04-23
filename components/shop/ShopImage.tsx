import { getSignedGetUrl } from "@/lib/r2";

export async function ShopImage({
  imageKey,
  alt,
  className = "",
  fallback = `https://picsum.photos/seed/${encodeURIComponent(alt)}/600/600`,
}: {
  imageKey: string | null | undefined;
  alt: string;
  className?: string;
  fallback?: string;
}) {
  const url = imageKey ? await getSignedGetUrl(imageKey, 60 * 60) : fallback;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={url} alt={alt} className={className} />
  );
}
