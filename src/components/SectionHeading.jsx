export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  theme = "light",
  headingId,
  className = "",
}) {
  const isCenter = align === "center";
  const isDark = theme === "dark";

  return (
    <div
      className={`${
        isCenter ? "mx-auto max-w-3xl text-center" : "max-w-3xl"
      } ${className}`}
    >
      {eyebrow && (
        <p
          className={`mb-3 inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.16em] uppercase ${
            isDark ? "text-magenta-accent" : "text-magenta"
          }`}
        >
          <span
            className={`inline-block h-px w-6 ${
              isDark ? "bg-magenta-accent" : "bg-magenta"
            }`}
            aria-hidden="true"
          />
          <span>{eyebrow}</span>
        </p>
      )}
      <h2
        id={headingId}
        className={`text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.5rem] lg:leading-[1.15] ${
          isDark ? "text-white" : "text-navy"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            isDark ? "text-white/75" : "text-muted"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
