import { useState, type HTMLAttributes, type ReactNode } from "react";
import { cn } from "./cn.js";

export type CarouselProps = HTMLAttributes<HTMLDivElement> & {
  items: ReactNode[];
  initialIndex?: number;
};

export function Carousel({ items, initialIndex = 0, className, ...props }: CarouselProps) {
  const [index, setIndex] = useState(() => Math.min(Math.max(initialIndex, 0), Math.max(items.length - 1, 0)));
  const count = items.length;
  const previous = () => setIndex((current) => (count ? (current - 1 + count) % count : 0));
  const next = () => setIndex((current) => (count ? (current + 1) % count : 0));

  return (
    <div className={cn("squid-carousel", className)} aria-roledescription="carousel" {...props}>
      <div className="squid-carousel-viewport" aria-live="polite">
        {items[index]}
      </div>
      <div className="squid-carousel-controls">
        <button type="button" onClick={previous} aria-label="Previous slide" disabled={!count}>‹</button>
        <span aria-label={`${count ? index + 1 : 0} of ${count}`}>{count ? `${index + 1} / ${count}` : "0 / 0"}</span>
        <button type="button" onClick={next} aria-label="Next slide" disabled={!count}>›</button>
      </div>
    </div>
  );
}
