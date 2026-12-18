import { Quote } from "lucide-react";

export default function TestimonialCard({ testimonial }) {
  if (!testimonial) return null;

  return (
    <article className="flex h-full flex-col justify-between rounded-[3px] border border-line bg-white p-6 shadow-2xs sm:p-7">
      <div>
        <Quote className="h-7 w-7 text-magenta/40" aria-hidden="true" />
        <blockquote className="mt-4 text-sm leading-relaxed text-charcoal sm:text-base">
          &ldquo;{testimonial.quote}&rdquo;
        </blockquote>
      </div>

      <div className="mt-6 border-t border-line pt-4">
        <p className="font-heading text-sm font-bold text-navy">
          {testimonial.authorName}
        </p>
        <p className="text-xs text-muted">
          {[testimonial.role, testimonial.company, testimonial.country]
            .filter(Boolean)
            .join(" • ")}
        </p>
      </div>
    </article>
  );
}
