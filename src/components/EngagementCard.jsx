import { ArrowRight, Check } from "lucide-react";
import Badge from "./Badge";
import SecondaryButton from "./SecondaryButton";

export default function EngagementCard({ model }) {
  return (
    <article className="flex h-full flex-col justify-between rounded-[3px] border border-line bg-white p-6 transition-all duration-200 hover:border-navy/25 hover:shadow-md sm:p-7">
      <div>
        <Badge variant="magenta">{model.badge}</Badge>

        <h3 className="mt-4 text-xl font-bold text-navy">{model.title}</h3>

        <div className="mt-4 space-y-3 text-sm leading-relaxed">
          <div>
            <p className="text-xs font-bold tracking-wider text-navy uppercase">
              Suitable For
            </p>
            <p className="mt-1 text-muted">{model.suitableFor}</p>
          </div>

          <div>
            <p className="text-xs font-bold tracking-wider text-navy uppercase">
              How It Works
            </p>
            <p className="mt-1 text-muted">{model.howItWorks}</p>
          </div>
        </div>

        <div className="mt-5 border-t border-line pt-4">
          <p className="text-xs font-bold tracking-wider text-navy uppercase">
            Key Benefits
          </p>
          <ul className="mt-2.5 space-y-2">
            {model.benefits.map((benefit) => (
              <li
                key={benefit}
                className="flex items-start gap-2 text-sm text-charcoal"
              >
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-magenta"
                  aria-hidden="true"
                />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-6 pt-2">
        <SecondaryButton href={model.ctaHref} className="w-full justify-between">
          <span>{model.ctaLabel}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </SecondaryButton>
      </div>
    </article>
  );
}
