import { useEffect, useState } from "react";

type Scheme = "light" | "dark" | null;

export default function useColorSchemeWeb(): Scheme {
  const get = (): Scheme => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return null;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  };

  const [scheme, setScheme] = useState<Scheme>(get);

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return;
    const m = window.matchMedia("(prefers-color-scheme: dark)");
    const handler = (e: MediaQueryListEvent) => setScheme(e.matches ? "dark" : "light");

    if (typeof m.addEventListener === "function") {
      m.addEventListener("change", handler);
    } else if (typeof (m as any).addListener === "function") {
      (m as any).addListener(handler);
    }

    return () => {
      if (typeof m.removeEventListener === "function") {
        m.removeEventListener("change", handler);
      } else if (typeof (m as any).removeListener === "function") {
        (m as any).removeListener(handler);
      }
    };
  }, []);

  return scheme;
}
