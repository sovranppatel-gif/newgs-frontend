import Link from "next/link";

export default function PrimaryButton({
  href,
  children,
  className = "",
  type = "button",
  onClick,
  disabled = false,
  target,
  rel,
}) {
  const baseClasses =
    "inline-flex items-center justify-center gap-2 rounded-[4px] bg-magenta px-6 py-3 text-sm font-semibold tracking-wide text-white shadow-sm transition-all duration-200 hover:bg-magenta-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-magenta-accent disabled:cursor-not-allowed disabled:opacity-60";

  if (href) {
    return (
      <Link
        href={href}
        target={target}
        rel={rel}
        className={`${baseClasses} ${className}`}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${className}`}
    >
      {children}
    </button>
  );
}
