import type { Shot as ShotData } from "@/data/apps";
import { smallOf } from "@/lib/image";
import { cn } from "@/lib/utils";

/** One captured screen. The full-size file is only fetched where it is shown large. */
export function ShotImage({
  src,
  alt,
  phone,
  sizes,
  eager,
  className,
}: {
  src: string;
  alt: string;
  phone?: boolean;
  sizes: string;
  eager?: boolean;
  className?: string;
}) {
  const [full, small] = phone ? [960, 480] : [2400, 1200];
  return (
    <img
      src={src}
      srcSet={`${smallOf(src)} ${small}w, ${src} ${full}w`}
      sizes={sizes}
      width={full}
      height={phone ? 2078 : 1500}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      draggable={false}
      className={className}
    />
  );
}

/**
 * A screen of an app, filling a box of any size: one wide window, or phones side by
 * side. In a tall box (a phone's) the phones keep a readable width and scroll.
 */
export function Shot({
  shot,
  size,
  described,
  eager,
}: {
  shot: ShotData;
  size: "thumb" | "panel" | "close";
  described?: boolean;
  eager?: boolean;
}) {
  const alt = (i: number) => (described ? shot.images[i].alt : "");
  if (!shot.phone) {
    return (
      <span className="flex h-full items-center">
        <ShotImage
          src={shot.images[0].src}
          alt={alt(0)}
          eager={eager}
          sizes={{ thumb: "210px", panel: "(min-width: 1136px) 912px, 86vw", close: "2400px" }[size]}
          className="shot-window block h-auto w-full"
        />
      </span>
    );
  }
  return (
    <span className="shot-phones flex h-full gap-[4cqw]">
      {shot.images.map((img, i) => (
        <span key={img.src} className="shot-phone block h-full shrink-0 overflow-hidden">
          <ShotImage
            src={img.src}
            alt={alt(i)}
            phone
            eager={eager}
            sizes={{ thumb: "50px", panel: "(min-width: 1136px) 270px, 40vw", close: "960px" }[size]}
            className={cn("block h-auto w-full")}
          />
        </span>
      ))}
    </span>
  );
}
