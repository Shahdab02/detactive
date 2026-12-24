import { useLayoutEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

const THEME_STORAGE_KEY = "vision-theme";

const ThemeToggle = () => {
  const [isDark, setIsDark] = useState(
    () => window.localStorage.getItem(THEME_STORAGE_KEY) === "dark",
  );

  useLayoutEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? "dark" : "light");
  }, [isDark]);

  const label = isDark ? "Switch to light mode" : "Switch to dark mode";
  const Icon = isDark ? Sun : Moon;

  return (
    <button
      type="button"
      onClick={() => setIsDark((current) => !current)}
      aria-label={label}
      aria-pressed={isDark}
      title={label}
      className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 bg-light-bg text-maroon transition-colors hover:bg-maroon hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage"
    >
      <Icon size={17} aria-hidden="true" />
    </button>
  );
};

export default ThemeToggle;
