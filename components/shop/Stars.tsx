export function Stars({ rating = 4 }: { rating?: number }) {
  return (
    <span className="inline-flex gap-0.5 text-[0.7rem] leading-none" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className={i <= rating ? "text-amber-500" : "text-muted-foreground/30"}>
          ★
        </span>
      ))}
    </span>
  );
}
