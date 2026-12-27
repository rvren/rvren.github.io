import type { ComponentProps } from "react";
import { Link } from "react-router-dom";
import { useGo, type Way } from "@/lib/go";

/** A link to a page of this site, that carries the icon of `app` along with it. */
export function AppLink({
  to,
  app,
  way,
  onClick,
  ...rest
}: ComponentProps<typeof Link> & { to: string; app?: string; way?: Way }) {
  const go = useGo();
  return (
    <Link
      to={to}
      onClick={(e) => {
        onClick?.(e);
        const plain = e.button === 0 && !(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey);
        if (e.defaultPrevented || !plain) return;
        e.preventDefault();
        go(to, app, way);
      }}
      {...rest}
    />
  );
}
