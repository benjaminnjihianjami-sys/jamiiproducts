import { Prisma } from "@prisma/client";
import { db } from "@/lib/db";

export const SHOP_SORT_OPTIONS = [
  { value: "latest", label: "Newest first" },
  { value: "price_asc", label: "Price: low to high" },
  { value: "price_desc", label: "Price: high to low" },
] as const;

export type ShopSort = (typeof SHOP_SORT_OPTIONS)[number]["value"];

const DEFAULT_SHOP_SORT: ShopSort = "latest";

function firstString(value?: string | string[]) {
  return Array.isArray(value) ? value[0] : value;
}

export function normalizeShopQuery(value?: string | string[]) {
  return (firstString(value) ?? "").trim().replace(/\s+/g, " ").slice(0, 80);
}

export function normalizeShopSort(value?: string | string[]): ShopSort {
  const raw = firstString(value);
  if (SHOP_SORT_OPTIONS.some((option) => option.value === raw)) {
    return raw as ShopSort;
  }
  return DEFAULT_SHOP_SORT;
}

function getShopOrderBy(sort: ShopSort): Prisma.ProductOrderByWithRelationInput[] {
  switch (sort) {
    case "price_asc":
      return [{ priceKES: "asc" }, { createdAt: "desc" }];
    case "price_desc":
      return [{ priceKES: "desc" }, { createdAt: "desc" }];
    case "latest":
    default:
      return [{ createdAt: "desc" }];
  }
}

function getShopWhere({
  query,
  categorySlug,
}: {
  query?: string;
  categorySlug?: string;
}): Prisma.ProductWhereInput {
  const normalizedQuery = normalizeShopQuery(query);

  return {
    isActive: true,
    ...(categorySlug
      ? {
          category: {
            is: { slug: categorySlug },
          },
        }
      : {}),
    ...(normalizedQuery
      ? {
          OR: [
            { name: { contains: normalizedQuery, mode: "insensitive" } },
            { description: { contains: normalizedQuery, mode: "insensitive" } },
            { brand: { contains: normalizedQuery, mode: "insensitive" } },
            {
              category: {
                is: {
                  name: { contains: normalizedQuery, mode: "insensitive" },
                },
              },
            },
          ],
        }
      : {}),
  };
}

export async function getShopProducts({
  query,
  sort = DEFAULT_SHOP_SORT,
  categorySlug,
  take,
}: {
  query?: string;
  sort?: ShopSort;
  categorySlug?: string;
  take?: number;
}) {
  return db.product.findMany({
    where: getShopWhere({ query, categorySlug }),
    orderBy: getShopOrderBy(sort),
    take,
    include: { category: true },
  });
}
