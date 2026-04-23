"use client";

import { useState, useTransition } from "react";
import { LoaderCircle, Minus, Plus } from "lucide-react";
import { setCartItemQuantityAction } from "@/app/shop/actions";
import { cn } from "@/lib/utils";

type Props = {
  productId: string;
  stock: number;
  initialQuantity?: number;
};

function clampDraftQuantity(value: number, stock: number) {
  if (!Number.isFinite(value)) return 1;
  return Math.min(Math.max(Math.round(value), 1), Math.max(stock, 1));
}

function clampCartQuantity(value: number, stock: number) {
  if (!Number.isFinite(value)) return 0;
  return Math.min(Math.max(Math.round(value), 0), Math.max(stock, 0));
}

export function ProductCardCartControls({
  productId,
  stock,
  initialQuantity = 0,
}: Props) {
  const normalizedInitialQuantity = clampCartQuantity(initialQuantity, stock);
  const [cartQuantity, setCartQuantity] = useState(normalizedInitialQuantity);
  const [draftQuantity, setDraftQuantity] = useState(
    String(normalizedInitialQuantity > 0 ? normalizedInitialQuantity : 1),
  );
  const [isPending, startTransition] = useTransition();

  if (stock <= 0) {
    return (
      <div className="mt-4 rounded-2xl border border-dashed border-border/70 bg-muted/30 p-3 text-center text-xs font-medium text-muted-foreground">
        Sold out for now
      </div>
    );
  }

  const syncQuantity = (nextQuantity: number) => {
    const safeQuantity = clampCartQuantity(nextQuantity, stock);
    const previousCartQuantity = cartQuantity;
    const previousDraftQuantity = draftQuantity;

    setCartQuantity(safeQuantity);
    setDraftQuantity(String(safeQuantity > 0 ? safeQuantity : 1));

    startTransition(async () => {
      try {
        await setCartItemQuantityAction(productId, safeQuantity);
      } catch {
        setCartQuantity(previousCartQuantity);
        setDraftQuantity(previousDraftQuantity);
      }
    });
  };

  const handleAddToCart = () => {
    syncQuantity(clampDraftQuantity(Number(draftQuantity), stock));
  };

  const handleDecrease = () => {
    if (cartQuantity > 0) {
      syncQuantity(cartQuantity - 1);
      return;
    }

    setDraftQuantity(String(clampDraftQuantity(Number(draftQuantity) - 1, stock)));
  };

  const handleIncrease = () => {
    if (cartQuantity > 0) {
      syncQuantity(cartQuantity + 1);
      return;
    }

    setDraftQuantity(String(clampDraftQuantity(Number(draftQuantity) + 1, stock)));
  };

  const handleInputCommit = () => {
    if (cartQuantity > 0) {
      syncQuantity(clampCartQuantity(Number(draftQuantity), stock));
      return;
    }

    setDraftQuantity(String(clampDraftQuantity(Number(draftQuantity), stock)));
  };

  return (
    <div
      className={cn(
        "mt-4 flex items-center gap-2 border-t border-border/70 pt-4 transition duration-300 max-md:opacity-100 max-md:translate-y-0",
        cartQuantity > 0
          ? "opacity-100 translate-y-0"
          : "md:pointer-events-none md:translate-y-2 md:opacity-0 md:group-hover:pointer-events-auto md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-within:pointer-events-auto md:group-focus-within:translate-y-0 md:group-focus-within:opacity-100",
      )}
    >
      <button
        type="button"
        onClick={handleAddToCart}
        disabled={isPending}
        className="inline-flex h-11 flex-1 items-center justify-center rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isPending ? (
          <LoaderCircle className="size-4 animate-spin" />
        ) : cartQuantity > 0 ? (
          "Update cart"
        ) : (
          "Add to cart"
        )}
      </button>

      <div className="flex h-11 items-center overflow-hidden rounded-full border border-border/70 bg-background shadow-sm">
        <button
          type="button"
          onClick={handleDecrease}
          disabled={isPending || (cartQuantity === 0 && clampDraftQuantity(Number(draftQuantity), stock) <= 1)}
          className="flex h-full w-10 items-center justify-center text-muted-foreground transition hover:bg-muted hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50"
          aria-label="Decrease quantity"
        >
          <Minus className="size-4" />
        </button>
        <input
          type="number"
          min={cartQuantity > 0 ? 0 : 1}
          max={stock}
          inputMode="numeric"
          value={draftQuantity}
          onChange={(event) => setDraftQuantity(event.target.value)}
          onBlur={handleInputCommit}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              if (cartQuantity > 0) {
                handleInputCommit();
              } else {
                handleAddToCart();
              }
            }
          }}
          disabled={isPending}
          className="h-full w-12 border-x border-border/70 bg-transparent text-center text-sm font-semibold outline-none"
          aria-label="Quantity"
        />
        <button
          type="button"
          onClick={handleIncrease}
          disabled={
            isPending ||
            (cartQuantity > 0
              ? clampCartQuantity(cartQuantity, stock) >= stock
              : clampDraftQuantity(Number(draftQuantity), stock) >= stock)
          }
          className="flex h-full w-10 items-center justify-center text-muted-foreground transition hover:bg-muted hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50"
          aria-label="Increase quantity"
        >
          <Plus className="size-4" />
        </button>
      </div>
    </div>
  );
}
