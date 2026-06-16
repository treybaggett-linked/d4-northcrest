// PLACEHOLDER LEGAL TEXT — This page contains generic placeholder content only.
// It must be reviewed and approved by qualified legal counsel before this site
// is published under a real domain or used with real client data.
// Do not treat this as a legally sufficient terms of service.

import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms of Service for the Northcrest Advisors website.",
};

const LAST_UPDATED = "January 1, 2025";

export default function TermsPage() {
  return (
    <div className="flex flex-col">
      {/* Header band */}
      <section className="bg-gray-950 pt-36 pb-16">
        <div className="mx-auto max-w-3xl px-6">
          <h1 className="font-heading text-4xl font-normal tracking-tight text-white sm:text-5xl">
            Terms of Service
          </h1>
          <p className="mt-3 text-base text-white/50">
            Last updated: {LAST_UPDATED}
          </p>
        </div>
      </section>

      {/* Body */}
      <section className="py-16">
        <div className="mx-auto max-w-3xl px-6">
          {/* Placeholder notice */}
          <div className="mb-10 rounded-xl border border-amber-200 bg-amber-50 px-6 py-4 text-sm text-amber-800 dark:border-amber-900/40 dark:bg-amber-950/30 dark:text-amber-300">
            <strong>Note:</strong> This is placeholder legal text. It has not
            been reviewed by legal counsel and does not constitute a legally
            enforceable terms of service. Northcrest Advisors must obtain
            counsel-reviewed text before publishing this site publicly.
          </div>

          <div className="prose prose-gray dark:prose-invert max-w-none space-y-10 text-lg leading-relaxed text-gray-600 dark:text-gray-400">

            <section aria-labelledby="terms-acceptance">
              <h2 id="terms-acceptance" className="text-2xl font-semibold text-gray-900 dark:text-white">
                1. Acceptance of Terms
              </h2>
              <p className="mt-4">
                By accessing or using the Northcrest Advisors website
                (&ldquo;Site&rdquo;), you agree to be bound by these Terms of Service
                (&ldquo;Terms&rdquo;). If you do not agree to these Terms, do not use
                the Site.
              </p>
            </section>

            <section aria-labelledby="terms-site-use">
              <h2 id="terms-site-use" className="text-2xl font-semibold text-gray-900 dark:text-white">
                2. Use of the Site
              </h2>
              <p className="mt-4">
                You agree to use the Site only for lawful purposes and in a manner that
                does not infringe the rights of others or restrict or inhibit their use
                and enjoyment of the Site. Prohibited conduct includes:
              </p>
              <ul className="mt-4 list-disc pl-6 space-y-2">
                <li>
                  Transmitting any content that is unlawful, harmful, threatening,
                  abusive, defamatory, or otherwise objectionable.
                </li>
                <li>
                  Attempting to gain unauthorized access to any portion of the Site or
                  its related systems or networks.
                </li>
                <li>
                  Using automated tools to scrape, crawl, or otherwise extract data
                  from the Site without our express written permission.
                </li>
              </ul>
            </section>

            <section aria-labelledby="terms-no-advice">
              <h2 id="terms-no-advice" className="text-2xl font-semibold text-gray-900 dark:text-white">
                3. No Professional Advice
              </h2>
              <p className="mt-4">
                The content on this Site is for general informational purposes only and
                does not constitute accounting, tax, legal, or other professional advice.
                No client relationship is formed by your use of this Site. For advice
                specific to your situation, please contact us directly to discuss an
                engagement.
              </p>
            </section>

            <section aria-labelledby="terms-ip">
              <h2 id="terms-ip" className="text-2xl font-semibold text-gray-900 dark:text-white">
                4. Intellectual Property
              </h2>
              <p className="mt-4">
                All content on this Site — including text, graphics, logos, and
                software — is the property of Northcrest Advisors or its licensors and
                is protected by applicable intellectual property laws. You may not
                reproduce, distribute, or create derivative works from any content on
                this Site without our express written permission.
              </p>
            </section>

            <section aria-labelledby="terms-links">
              <h2 id="terms-links" className="text-2xl font-semibold text-gray-900 dark:text-white">
                5. Third-Party Links
              </h2>
              <p className="mt-4">
                The Site may contain links to third-party websites. These links are
                provided for your convenience only. We have no control over the content
                of those sites and accept no responsibility for them or for any loss or
                damage that may arise from your use of them.
              </p>
            </section>

            <section aria-labelledby="terms-disclaimer">
              <h2 id="terms-disclaimer" className="text-2xl font-semibold text-gray-900 dark:text-white">
                6. Disclaimer of Warranties
              </h2>
              <p className="mt-4">
                The Site is provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis
                without warranties of any kind, either express or implied, including but
                not limited to warranties of merchantability, fitness for a particular
                purpose, or non-infringement.
              </p>
            </section>

            <section aria-labelledby="terms-liability">
              <h2 id="terms-liability" className="text-2xl font-semibold text-gray-900 dark:text-white">
                7. Limitation of Liability
              </h2>
              <p className="mt-4">
                To the fullest extent permitted by law, Northcrest Advisors shall not
                be liable for any indirect, incidental, special, consequential, or
                punitive damages arising from your use of, or inability to use, the
                Site or its content.
              </p>
            </section>

            <section aria-labelledby="terms-privacy">
              <h2 id="terms-privacy" className="text-2xl font-semibold text-gray-900 dark:text-white">
                8. Privacy
              </h2>
              <p className="mt-4">
                Your use of the Site is also governed by our{" "}
                <Link
                  href="/privacy"
                  className="text-gray-900 underline hover:no-underline dark:text-white"
                >
                  Privacy Policy
                </Link>
                , which is incorporated into these Terms by reference.
              </p>
            </section>

            <section aria-labelledby="terms-changes">
              <h2 id="terms-changes" className="text-2xl font-semibold text-gray-900 dark:text-white">
                9. Changes to These Terms
              </h2>
              <p className="mt-4">
                We reserve the right to modify these Terms at any time. Changes will be
                effective immediately upon posting to the Site. Your continued use of
                the Site after changes are posted constitutes your acceptance of the
                revised Terms.
              </p>
            </section>

            <section aria-labelledby="terms-governing">
              <h2 id="terms-governing" className="text-2xl font-semibold text-gray-900 dark:text-white">
                10. Governing Law
              </h2>
              <p className="mt-4">
                These Terms are governed by and construed in accordance with the laws
                of the state in which Northcrest Advisors is registered, without regard
                to its conflict of law provisions. [Placeholder — insert governing
                jurisdiction with counsel.]
              </p>
            </section>

            <section aria-labelledby="terms-contact">
              <h2 id="terms-contact" className="text-2xl font-semibold text-gray-900 dark:text-white">
                11. Contact
              </h2>
              <p className="mt-4">
                Questions about these Terms may be directed to:
              </p>
              <address className="mt-4 not-italic">
                <p>Northcrest Advisors</p>
                <p>1200 Commerce Drive, Suite 400</p>
                <p>Northcrest, ST 00000</p>
                <p>
                  <a
                    href="mailto:info@northcrestadvisors.com"
                    className="text-gray-900 underline hover:no-underline dark:text-white"
                  >
                    info@northcrestadvisors.com
                  </a>
                </p>
              </address>
            </section>

          </div>

          <div className="mt-12 border-t border-gray-100 pt-8 dark:border-white/10">
            <Link
              href="/"
              className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors dark:text-gray-400 dark:hover:text-white"
            >
              &larr; Back to home
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
