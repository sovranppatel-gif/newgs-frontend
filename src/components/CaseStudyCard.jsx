import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Badge from "./Badge";

export default function CaseStudyCard({ study }) {
  return (
    <article className="flex h-full flex-col justify-between rounded-[3px] border border-line bg-white p-6 transition-all duration-200 hover:border-navy/25 hover:shadow-md sm:p-7">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge variant="magenta">{study.category}</Badge>
          <span className="text-xs font-semibold text-muted">
            {study.projectRef}
          </span>
        </div>

        <h3 className="mt-4 text-xl font-bold leading-snug text-navy">
          <Link
            href={`/case-studies/${study.slug}`}
            className="transition-colors hover:text-magenta"
          >
            {study.title}
          </Link>
        </h3>

        <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted">
          <div>
            <p className="text-xs font-bold tracking-wider text-navy uppercase">
              Challenge
            </p>
            <p className="mt-1">{study.businessChallenge}</p>
          </div>
          <div>
            <p className="text-xs font-bold tracking-wider text-navy uppercase">
              Engineering Approach
            </p>
            <p className="mt-1">{study.approach}</p>
          </div>
        </div>

        <div className="mt-5">
          <p className="text-xs font-bold tracking-wider text-navy uppercase">
            Key Deliverables
          </p>
          <ul className="mt-2 space-y-1.5">
            {study.deliverables.slice(0, 3).map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-xs leading-relaxed text-charcoal sm:text-sm"
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-magenta"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-6 border-t border-line pt-4">
        <Link
          href={`/case-studies/${study.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-magenta transition-colors hover:text-magenta-accent"
        >
          Read Full Case Study
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
