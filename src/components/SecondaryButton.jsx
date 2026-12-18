import Link from "next/link";

export default function SecondaryButton({
  href,
  children,
  variant = "light",
  className = "",
  type = "button",
  onClick,
  target,
  rel,
}) {
  const variantClasses =
    variant === "dark"
      ? "border border-white/25 bg-white/5 text-white hover:bg-white/10 hover:border-white/40 focus-visible:outline-white"
      : "border border-navy/20 bg-white text-navy hover:border-navy/40 hover:bg-offwhite focus-visible:outline-navy";

  const baseClasses =
    "inline-flex items-center justify-center gap-2 rounded-[4px] px-6 py-3 text-sm font-semibold tracking-wide transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2";

  if (href) {
    return (
      <Link
        href={href}
        target={target}
        rel={rel}
        className={`${baseClasses} ${variantClasses} ${className}`}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseClasses} ${variantClasses} ${className}`}
    >
      {children}
    </button>
  );
}
