const Loading = () => (
  <div
    role="status"
    aria-live="polite"
    className="overflow-hidden rounded-[28px] border border-line bg-surface p-6 shadow-sm sm:p-8"
  >
    <div className="animate-pulse">
      <div className="h-4 w-32 rounded-full bg-surface-soft" />

      <div className="mt-4 h-8 w-2/5 rounded-lg bg-surface-soft" />

      <div className="mt-10 flex items-center gap-6">
        <div className="h-24 w-24 rounded-full bg-surface-soft" />

        <div className="space-y-3">
          <div className="h-12 w-36 rounded-lg bg-surface-soft" />
          <div className="h-4 w-28 rounded bg-surface-soft" />
        </div>
      </div>

      <div className="mt-10 grid grid-cols-2 gap-4">
        <div className="h-24 rounded-2xl bg-surface-soft" />
        <div className="h-24 rounded-2xl bg-surface-soft" />
      </div>
    </div>

    <span className="sr-only">
      Loading weather data...
    </span>
  </div>
);

export default Loading;