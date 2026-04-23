import { getSignedGetUrl } from "@/lib/r2";

export async function CourseCardImage({
  imageKey,
  alt,
  seed,
  className,
}: {
  imageKey: string | null | undefined;
  alt: string;
  seed: string;
  className?: string;
}) {
  const url = imageKey
    ? await getSignedGetUrl(imageKey, 60 * 60)
    : `https://picsum.photos/seed/${encodeURIComponent(seed)}/640/360`;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={url}
      alt={alt}
      className={className ?? "w-full h-full object-cover"}
    />
  );
}
