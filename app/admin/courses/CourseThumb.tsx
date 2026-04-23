import { getSignedGetUrl } from "@/lib/r2";

export async function CourseThumb({
  imageKey,
  alt,
  size = 56,
  className,
}: {
  imageKey: string | null | undefined;
  alt: string;
  size?: number;
  className?: string;
}) {
  if (!imageKey) {
    return (
      <div
        className={"rounded-md bg-muted flex items-center justify-center text-xs text-muted-foreground " + (className ?? "")}
        style={{ width: size, height: size }}
      >
        —
      </div>
    );
  }
  const url = await getSignedGetUrl(imageKey, 60 * 60);
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={url}
      alt={alt}
      className={"rounded-md object-cover bg-muted " + (className ?? "")}
      style={{ width: size, height: size }}
    />
  );
}
