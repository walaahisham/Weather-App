import ThemeToggle from "../shared/ThemeToggle";
import { CloudSunIcon } from "../shared/Icons";

const Header = () => {
  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-bg/85 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <a
          href="#"
          className="flex items-center gap-3"
          aria-label="Weatherly home"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-600/20">
            <CloudSunIcon className="h-6 w-6" />
          </span>

          <span>
            <span className="block font-display text-xl font-extrabold tracking-tight">
              Weatherly
            </span>
            <span className="block text-[11px] font-medium tracking-[0.16em] text-muted uppercase">
              Weather dashboard
            </span>
          </span>
        </a>

        <div className="flex items-center gap-3">
          <span className="hidden rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-semibold text-muted sm:inline-flex">
            Your weather companion
          </span>

          <ThemeToggle />
        </div>
      </div>
    </header>
  );
};

export default Header;