import { useEffect } from "react";
import { profile } from "@/data/resume";

/** The page's name in the browser tab. The built pages carry the same one (scripts/pages.ts). */
export function useTitle(page: string) {
  useEffect(() => {
    const before = document.title;
    document.title = `${page} · ${profile.name}`;
    return () => {
      document.title = before;
    };
  }, [page]);
}
