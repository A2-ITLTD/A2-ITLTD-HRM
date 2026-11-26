export default function Loading({
  label = "Loading…",
  fullScreen = false,
  compact = false,
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className={`flex flex-col items-center justify-center gap-3 text-center ${
        fullScreen ? "min-h-screen w-full" : compact ? "w-full py-6" : "w-full py-12"
      }`}
    >
      <span
        aria-hidden="true"
        className={`${
          compact ? "h-6 w-6 border-2" : "h-10 w-10 border-[3px]"
        } animate-spin rounded-full border-slate-200 border-t-[#2563eb]`}
      />
      <span
        className={`${compact ? "text-xs" : "text-sm"} font-medium text-slate-500`}
      >
        {label}
      </span>
    </div>
  );
}
