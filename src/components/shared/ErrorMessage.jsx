import { RefreshIcon } from "./Icons";

const ErrorMessage = ({ message, onRetry }) => (
  <div
    role="alert"
    className="rounded-[28px] border border-rose-200 bg-rose-50 p-7 text-center dark:border-rose-900/60 dark:bg-rose-950/20" >
    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-100 text-2xl dark:bg-rose-900/40">
      ⚠️
    </div>

    <h2 className="mt-4 text-xl font-extrabold text-rose-950 dark:text-rose-100">
      Couldn't load the weather
    </h2>

    <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-rose-800/80 dark:text-rose-200/80">
      {message}
    </p>

    {onRetry && (
      <button type="button" 
      onClick={onRetry} 
      className="mt-5 inline-flex items-center gap-2 rounded-xl bg-rose-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-rose-700">
        <RefreshIcon />
        Try again
      </button>
    )}
  </div>
);

export default ErrorMessage;