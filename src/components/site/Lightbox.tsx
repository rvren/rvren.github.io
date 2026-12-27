import { useLayoutEffect, useRef } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import type { Shot } from "@/data/apps";
import { cn } from "@/lib/utils";
import { round } from "./Shell";
import { ShotImage } from "./Shot";

/** A screen at full size. On a narrow window it keeps a readable width and pans. */
export function Lightbox({
  name,
  shots,
  index,
  onIndex,
  onClose,
}: {
  name: string;
  shots: Shot[];
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const shot = shots[index];
  const step = (by: number) => shots[index + by] && onIndex(index + by);

  // Before it is painted, so that the screen can be seen to grow into it.
  useLayoutEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
      dialog?.close();
    };
  }, []);

  const button = cn(round, "disabled:pointer-events-none disabled:opacity-30");
  return (
    <dialog
      ref={ref}
      aria-label={`${name}, ${shot.title}`}
      data-testid="lightbox"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") step(-1);
        if (e.key === "ArrowRight") step(1);
      }}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-background p-0 text-foreground"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <p key={index} className="truncate duration-300 animate-in fade-in text-[0.95rem] font-medium">{shot.title}</p>
          <div className="flex shrink-0 items-center gap-2">
            <button type="button" aria-label="Previous screen" onClick={() => step(-1)} disabled={index === 0} className={button}>
              <ArrowLeft data-go="left" className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Next screen"
              onClick={() => step(1)}
              disabled={index === shots.length - 1}
              className={button}
            >
              <ArrowRight data-go="right" className="h-4 w-4" />
            </button>
            <button type="button" aria-label="Close" onClick={onClose} data-testid="lightbox-close" className={cn(button, "ml-2")}>
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
        <div
          key={index}
          onClick={(e) => e.target === e.currentTarget && onClose()}
          className="flex min-h-0 flex-1 items-center overflow-auto px-5 duration-300 animate-in fade-in sm:px-8"
        >
          <div className="m-auto flex h-full items-center gap-4 sm:gap-8">
            {shot.images.map((img) => (
              <ShotImage
                key={img.src}
                {...img}
                phone={shot.phone}
                eager
                sizes={shot.phone ? "480px" : "2400px"}
                className={
                  shot.phone
                    ? "h-full max-h-[844px] w-auto max-w-none rounded-[28px]"
                    : "h-auto max-h-full w-auto min-w-[56rem] max-w-full rounded-xl sm:min-w-0"
                }
              />
            ))}
          </div>
        </div>
        <p className="mx-auto max-w-2xl px-5 py-4 text-center text-[0.9rem] leading-relaxed text-muted-foreground sm:px-8">
          {shot.detail}
        </p>
      </div>
    </dialog>
  );
}
