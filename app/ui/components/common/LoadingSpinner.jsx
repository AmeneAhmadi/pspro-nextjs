export default function LoadingSpinner() {
    return (
    <div
      className="w-12 h-12 animate-spin rounded-full border-4 border-solid border-sky-500 border-t-transparent"
      role="status"
      aria-live="polite"
    >
      <span className="sr-only">Loading...</span>
    </div>
  );
};
