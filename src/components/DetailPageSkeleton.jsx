import Container from "./Container";

export default function DetailPageSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading page content">
      <section className="relative overflow-hidden bg-navy py-16 text-white sm:py-20">
        <div
          className="bg-engineering-grid pointer-events-none absolute inset-0"
          aria-hidden="true"
        />
        <Container className="relative">
          <div className="h-4 w-36 animate-pulse rounded bg-white/15" />
          <div className="mt-5 h-10 w-full max-w-2xl animate-pulse rounded bg-white/15" />
          <div className="mt-4 h-5 w-full max-w-xl animate-pulse rounded bg-white/10" />
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-8">
              <div className="aspect-[16/9] w-full animate-pulse rounded-2xl bg-offwhite" />
              <div className="h-6 w-48 animate-pulse rounded bg-offwhite" />
              <div className="h-24 w-full animate-pulse rounded bg-offwhite" />
            </div>
            <aside className="space-y-6 lg:col-span-4">
              <div className="h-64 w-full animate-pulse rounded-2xl bg-offwhite" />
            </aside>
          </div>
        </Container>
      </section>
    </div>
  );
}
