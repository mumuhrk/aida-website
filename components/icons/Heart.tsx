export function HeartIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M12 20.5s-7.5-4.55-7.5-10.25A4.25 4.25 0 0 1 12 6.5a4.25 4.25 0 0 1 7.5 3.75c0 5.7-7.5 10.25-7.5 10.25Z" />
    </svg>
  );
}
