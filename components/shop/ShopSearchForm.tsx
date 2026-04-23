import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  action?: string;
  defaultValue?: string;
  placeholder?: string;
  buttonLabel?: string;
  className?: string;
  inputClassName?: string;
  buttonClassName?: string;
  hiddenFields?: Record<string, string | undefined>;
};

export function ShopSearchForm({
  action = "/shop/products",
  defaultValue = "",
  placeholder = "Search products, categories, or brands",
  buttonLabel = "Search",
  className,
  inputClassName,
  buttonClassName,
  hiddenFields,
}: Props) {
  return (
    <form action={action} className={cn("flex items-center gap-2", className)}>
      {hiddenFields
        ? Object.entries(hiddenFields).map(([name, value]) =>
            value ? <input key={name} type="hidden" name={name} value={value} /> : null,
          )
        : null}

      <div
        className={cn(
          "flex h-12 flex-1 items-center gap-3 rounded-full border border-border/70 bg-background px-4 shadow-sm",
          inputClassName,
        )}
      >
        <Search className="size-4 shrink-0 text-muted-foreground" />
        <input
          type="search"
          name="q"
          defaultValue={defaultValue}
          placeholder={placeholder}
          className="h-full flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
        />
      </div>

      <button
        className={cn(
          "inline-flex h-12 shrink-0 items-center justify-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-sm transition hover:opacity-90",
          buttonClassName,
        )}
      >
        {buttonLabel}
      </button>
    </form>
  );
}
