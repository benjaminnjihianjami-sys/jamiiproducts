import { getSignedGetUrl } from "@/lib/r2";

export async function CategoryImage({
  imageKey,
  name,
  size = 48,
}: {
  imageKey: string | null;
  name: string;
  size?: number;
}) {
  if (!imageKey) {
    return (
      <div
        className="rounded-full bg-muted flex items-center justify-center text-xs text-muted-foreground"
        style={{ width: size, height: size }}
      >
        {name.slice(0, 2).toUpperCase()}
      </div>
    );
  }
  const url = await getSignedGetUrl(imageKey, 60 * 60);
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={url}
      alt={name}
      className="rounded-full object-cover bg-muted"
      style={{ width: size, height: size }}
    />
  );
}
