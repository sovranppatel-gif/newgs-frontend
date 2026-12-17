import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function Breadcrumbs({ items = [], theme = "light" }) {
  const isDark = theme === "dark";

  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol
        className={`flex flex-wrap items-center gap-1.5 text-xs font-medium sm:text-sm ${
          isDark ? "text-white/65" : "text-muted"
        }`}
      >
        <li>
          <Link
            href="/"
            className={`transition-colors ${
              isDark ? "hover:text-white" : "hover:text-navy"
            }`}
          >
            Home
          </Link>
        </li>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.label} className="flex items-center gap-1.5">
              <ChevronRight className="h-3.5 w-3.5 shrink-0 opacity-60" aria-hidden="true" />
              {isLast || !item.href ? (
                <span
                  className={isDark ? "text-white font-semibold" : "text-navy font-semibold"}
                  aria-current={isLast ? "page" : undefined}
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className={`transition-colors ${
                    isDark ? "hover:text-white" : "hover:text-navy"
                  }`}
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
