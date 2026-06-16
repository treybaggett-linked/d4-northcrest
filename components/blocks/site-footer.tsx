import Link from "next/link";
import { SERVICES, INDUSTRIES } from "@/lib/site-content";

export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-100 bg-gray-50 dark:border-white/10 dark:bg-gray-950">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <Link
              href="/"
              className="font-heading text-xl font-normal tracking-tight text-gray-900 dark:text-white"
            >
              Northcrest Advisors
            </Link>
            <p className="mt-3 text-base leading-relaxed text-gray-500 dark:text-gray-400">
              Accounting, tax, and advisory services for businesses that need a
              financial partner, not just a number cruncher.
            </p>
            <div className="mt-6 space-y-1 text-base text-gray-500 dark:text-gray-400">
              <p>1200 Commerce Drive, Suite 400</p>
              <p>Northcrest, ST 00000</p>
              <p className="mt-2">
                <a
                  href="tel:+15550000000"
                  className="hover:text-gray-900 dark:hover:text-white transition-colors"
                >
                  (555) 000-0000
                </a>
              </p>
              <p>
                <a
                  href="mailto:info@northcrestadvisors.com"
                  className="hover:text-gray-900 dark:hover:text-white transition-colors"
                >
                  info@northcrestadvisors.com
                </a>
              </p>
            </div>
          </div>

          {/* Services column */}
          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500">
              Services
            </h3>
            <ul className="space-y-2">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="text-base text-gray-600 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Industries column */}
          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500">
              Industries
            </h3>
            <ul className="space-y-2">
              {INDUSTRIES.map((i) => (
                <li key={i.slug}>
                  <Link
                    href={`/industries/${i.slug}`}
                    className="text-base text-gray-600 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
                  >
                    {i.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company column */}
          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500">
              Company
            </h3>
            <ul className="space-y-2">
              {[
                { label: "About", href: "/about" },
                { label: "Team", href: "/team" },
                { label: "Insights", href: "/insights" },
                { label: "Contact", href: "/contact" },
                { label: "Client Portal", href: "/client-portal" },
              ].map(({ label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="text-base text-gray-600 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 border-t border-gray-200 dark:border-white/10 pt-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-xs text-gray-400 dark:text-gray-600">
            &copy; {currentYear} Northcrest Advisors. All rights reserved.
          </p>
          <div className="flex items-center gap-4 flex-wrap justify-center">
            <p className="text-xs text-gray-400 dark:text-gray-600">
              CPA firm — placeholder for state licensing disclosure.
            </p>
            <Link
              href="/privacy"
              className="text-xs text-gray-400 transition-colors hover:text-gray-900 dark:text-gray-600 dark:hover:text-white"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="text-xs text-gray-400 transition-colors hover:text-gray-900 dark:text-gray-600 dark:hover:text-white"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
