import { useTheme } from "../../hooks/useTheme";
import { MoonIcon, SunIcon } from "./Icons";

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={
        isDark ? "Switch to light theme" : "Switch to dark theme"
      }
      title={
        isDark ? "Switch to light mode" : "Switch to dark mode"
      }
      className="flex h-11 w-11 items-center justify-center rounded-2xl border border-line bg-surface text-muted shadow-sm transition hover:-translate-y-0.5 hover:border-blue-300 hover:text-accent"
    >
      {isDark ? <SunIcon /> : <MoonIcon />}
    </button>
  );
};

export default ThemeToggle;