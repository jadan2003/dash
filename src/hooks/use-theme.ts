import { useMemo } from "react";
import useColorScheme from "./use-color-scheme";
import { colors as baseColors } from "../constants/colors";

export default function useTheme() {
  const scheme = useColorScheme() || "light";

  const theme = useMemo(() => {
    const dark = scheme === "dark";
    return {
      scheme,
      colors: {
        ...baseColors,
        background: dark ? "#000000" : baseColors.background,
        text: dark ? "#FFFFFF" : baseColors.text,
      },
    };
  }, [scheme]);

  return theme;
}
