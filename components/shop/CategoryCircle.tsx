import Link from "next/link";
import { ShopImage } from "./ShopImage";
import type { Category } from "@prisma/client";

export function CategoryCircle({ category }: { category: Category }) {
  return (
    <Link
      href={`/shop/category/${category.slug}`}
      className="flex flex-col items-center gap-2 group shrink-0"
    >
      <div className="size-24 md:size-28 rounded-full overflow-hidden border-2 border-[--jamii-tan,oklch(0.85_0.05_75)] bg-card flex items-center justify-center group-hover:border-primary transition">
        <ShopImage
          imageKey={category.imageKey}
          alt={category.name}
          className="size-full object-cover"
          fallback={`https://picsum.photos/seed/${encodeURIComponent(category.slug)}/200/200`}
        />
      </div>
      <span className="text-sm font-medium text-foreground/80 group-hover:text-primary">
        {category.name}
      </span>
    </Link>
  );
}
