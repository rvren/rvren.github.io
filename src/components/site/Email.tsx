import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

const item =
  "flex h-11 w-full items-center justify-between gap-4 rounded-full px-4 text-left transition-colors duration-300 hover:bg-secondary";

/**
 * A mailto link does nothing for a reader without a mail app, so this opens the ways
 * to write instead: the address to copy, Gmail, and the mail app for who has one.
 */
export function Email({
  href,
  className,
  place,
  testId,
  children,
}: {
  /** The mailto link, with its subject if it has one. */
  href: string;
  className?: string;
  /** Where the panel goes, beside the button. */
  place: string;
  testId?: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const all = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const said = useRef<HTMLSpanElement>(null);
  const id = useId();
  const { pathname: address, searchParams } = new URL(href);
  const subject = searchParams.get("subject");
  const gmail = `https://mail.google.com/mail/?${new URLSearchParams({ view: "cm", fs: "1", to: address, ...(subject && { su: subject }) })}`;

  useEffect(() => {
    if (!open) return setCopied(false);
    const away = (e: Event) => !all.current?.contains(e.target as Node) && setOpen(false);
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("pointerdown", away);
    document.addEventListener("focusin", away);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("focusin", away);
      document.removeEventListener("keydown", key);
    };
  }, [open]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
    } catch {
      // Not allowed to: the address is selected instead, ready to be copied by hand.
      getSelection()?.selectAllChildren(said.current!);
    }
  };

  return (
    <div ref={all} className="relative">
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        data-testid={testId}
        onClick={() => setOpen(!open)}
        className={className}
      >
        {children}
      </button>
      <div
        id={id}
        role="group"
        aria-label="Ways to write to me"
        data-open={open || undefined}
        className={cn("ways absolute z-40 w-[min(19rem,calc(100vw-2.5rem))] rounded-[1.6rem] bg-card p-1.5 text-[0.9rem] text-foreground", place)}
      >
        <button type="button" onClick={copy} className={item}>
          <span ref={said} className="truncate font-medium">
            {address}
          </span>
          <span aria-live="polite" className="flex shrink-0 items-center gap-1.5 text-muted-foreground">
            {copied ? "Copied" : "Copy"}
            {copied ? <Check key="done" className="turned h-4 w-4" strokeWidth={1.75} /> : <Copy className="h-4 w-4" strokeWidth={1.75} />}
          </span>
        </button>
        <a href={gmail} target="_blank" rel="noreferrer" onClick={() => setOpen(false)} className={item}>
          Write in Gmail
          <ArrowUpRight data-go="out" className="h-4 w-4 text-muted-foreground" strokeWidth={1.75} />
        </a>
        <a href={href} onClick={() => setOpen(false)} className={item}>
          Open mail app
          <ArrowUpRight data-go="out" className="h-4 w-4 text-muted-foreground" strokeWidth={1.75} />
        </a>
      </div>
    </div>
  );
}
