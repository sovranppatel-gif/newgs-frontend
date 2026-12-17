export default function Badge({
  children,
  variant = "light",
  className = "",
}) {
  const styles = {
    light:
      "bg-offwhite text-navy border border-line",
    dark:
      "bg-navy-elevated text-white/90 border border-navy-border",
    magenta:
      "bg-magenta/10 text-magenta border border-magenta/20",
    magentaDark:
      "bg-magenta/25 text-white border border-magenta-accent/40",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold tracking-wide ${
        styles[variant] || styles.light
      } ${className}`}
    >
      {children}
    </span>
  );
}
