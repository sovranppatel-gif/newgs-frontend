import Container from "./Container";
import Breadcrumbs from "./Breadcrumbs";

export default function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs = [],
  children,
}) {
  return (
    <section className="relative overflow-hidden bg-navy py-16 text-white sm:py-20">
      <div className="bg-engineering-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <Container className="relative">
        <Breadcrumbs items={breadcrumbs} theme="dark" />
        <div className="max-w-3xl">
          {eyebrow && (
            <p className="mb-3 text-xs font-bold tracking-[0.16em] text-magenta-accent uppercase">
              {eyebrow}
            </p>
          )}
          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.12]">
            {title}
          </h1>
          {description && (
            <p className="mt-4 text-base leading-relaxed text-white/75 sm:text-lg">
              {description}
            </p>
          )}
          {children && <div className="mt-7">{children}</div>}
        </div>
      </Container>
    </section>
  );
}
