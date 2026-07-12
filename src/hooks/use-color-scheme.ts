import { useEffect, useState } from "react";
import { Appearance, ColorSchemeName } from "react-native";

export default function useColorScheme(): ColorSchemeName {
  const [scheme, setScheme] = useState<ColorSchemeName>(Appearance.getColorScheme() ?? "light");

  useEffect(() => {
    const subscription = Appearance.addChangeListener(({ colorScheme }) => {
      setScheme(colorScheme);
    });
    return () => {
      // subscription may be a remove() function or an object with remove()
      // call remove if present
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const sub: any = subscription;
      if (typeof sub?.remove === "function") sub.remove();
    };
  }, []);

  return scheme;
}
