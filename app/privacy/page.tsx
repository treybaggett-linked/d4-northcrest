// PLACEHOLDER LEGAL TEXT — This page contains generic placeholder content only.
// It must be reviewed and approved by qualified legal counsel before this site
// is published under a real domain or used with real client data.
// Do not treat this as a legally sufficient privacy policy.

import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Northcrest Advisors — how we collect, use, and protect your information.",
};

const LAST_UPDATED = "January 1, 2025";

export default function PrivacyPage() {
  return (
    <div className="flex flex-col">
      {/* Header band */}
      <section className="bg-gray-950 pt-36 pb-16">
        <div className="mx-auto max-w-3xl px-6">
          <h1 className="font-heading text-4xl font-normal tracking-tight text-white sm:text-5xl">
            Privacy Policy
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
            enforceable privacy policy. Northcrest Advisors must obtain
            counsel-reviewed text before publishing this site publicly.
          </div>

          <div className="prose prose-gray dark:prose-invert max-w-none space-y-10 text-lg leading-relaxed text-gray-600 dark:text-gray-400">

            <section aria-labelledby="privacy-intro">
              <h2 id="privacy-intro" className="text-2xl font-semibold text-gray-900 dark:text-white">
                1. Introduction
              </h2>
              <p className="mt-4">
                Northcrest Advisors (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) respects your privacy and is
                committed to protecting the personal information you share with us. This
                Privacy Policy describes how we collect, use, disclose, and safeguard
                information when you visit our website or contact us about our services.
              </p>
              <p className="mt-4">
                By using this website, you agree to the collection and use of information
                in accordance with this policy.
              </p>
            </section>

            <section aria-labelledby="privacy-collect">
              <h2 id="privacy-collect" className="text-2xl font-semibold text-gray-900 dark:text-white">
                2. Information We Collect
              </h2>
              <p className="mt-4">
                We may collect the following categories of information:
              </p>
              <ul className="mt-4 list-disc pl-6 space-y-2">
                <li>
                  <strong>Contact information</strong> — name, email address, phone
                  number, and company name provided through our contact form or
                  communications.
                </li>
                <li>
                  <strong>Inquiry details</strong> — the content of messages you submit
                  through our website, including the services you are interested in.
                </li>
                <li>
                  <strong>Usage data</strong> — information your browser automatically
                  sends, such as your IP address, browser type, pages visited, and
                  time spent on pages.
                </li>
                <li>
                  <strong>Cookies and similar technologies</strong> — see Section 5
                  below.
                </li>
              </ul>
              <p className="mt-4">
                We do not collect sensitive financial or tax data through this website.
                Engagement-specific financial information is handled through separate,
                secure client communication channels.
              </p>
            </section>

            <section aria-labelledby="privacy-use">
              <h2 id="privacy-use" className="text-2xl font-semibold text-gray-900 dark:text-white">
                3. How We Use Your Information
              </h2>
              <p className="mt-4">We use the information we collect to:</p>
              <ul className="mt-4 list-disc pl-6 space-y-2">
                <li>Respond to your inquiries and consultation requests.</li>
                <li>
                  Communicate with you about services, updates, and relevant
                  information you have opted in to receive.
                </li>
                <li>
                  Improve our website and understand how visitors interact with it.
                </li>
                <li>
                  Comply with applicable legal and professional obligations.
                </li>
              </ul>
            </section>

            <section aria-labelledby="privacy-share">
              <h2 id="privacy-share" className="text-2xl font-semibold text-gray-900 dark:text-white">
                4. Sharing Your Information
              </h2>
              <p className="mt-4">
                We do not sell or rent your personal information to third parties. We
                may share information in the following limited circumstances:
              </p>
              <ul className="mt-4 list-disc pl-6 space-y-2">
                <li>
                  <strong>Service providers</strong> — third-party vendors who assist us
                  in operating our website or providing services (e.g., email delivery,
                  hosting), subject to confidentiality obligations.
                </li>
                <li>
                  <strong>Legal requirements</strong> — when disclosure is required by
                  law, subpoena, or court order, or to protect the rights, property, or
                  safety of Northcrest Advisors or others.
                </li>
              </ul>
            </section>

            <section aria-labelledby="privacy-cookies">
              <h2 id="privacy-cookies" className="text-2xl font-semibold text-gray-900 dark:text-white">
                5. Cookies
              </h2>
              <p className="mt-4">
                Our website may use cookies and similar tracking technologies to
                enhance your experience and analyze site usage. You can instruct your
                browser to refuse all cookies or to indicate when a cookie is being
                sent. However, if you do not accept cookies, some portions of our
                website may not function properly.
              </p>
            </section>

            <section aria-labelledby="privacy-security">
              <h2 id="privacy-security" className="text-2xl font-semibold text-gray-900 dark:text-white">
                6. Data Security
              </h2>
              <p className="mt-4">
                We implement commercially reasonable security measures to protect your
                information from unauthorized access, alteration, disclosure, or
                destruction. However, no method of transmission over the internet or
                electronic storage is 100% secure, and we cannot guarantee absolute
                security.
              </p>
            </section>

            <section aria-labelledby="privacy-retention">
              <h2 id="privacy-retention" className="text-2xl font-semibold text-gray-900 dark:text-white">
                7. Data Retention
              </h2>
              <p className="mt-4">
                We retain personal information for as long as necessary to fulfill the
                purposes described in this policy, comply with our legal obligations,
                resolve disputes, and enforce our agreements.
              </p>
            </section>

            <section aria-labelledby="privacy-rights">
              <h2 id="privacy-rights" className="text-2xl font-semibold text-gray-900 dark:text-white">
                8. Your Rights
              </h2>
              <p className="mt-4">
                Depending on your jurisdiction, you may have rights regarding your
                personal information, including the right to access, correct, or request
                deletion of your data. To exercise any of these rights, please contact
                us at the information below.
              </p>
            </section>

            <section aria-labelledby="privacy-children">
              <h2 id="privacy-children" className="text-2xl font-semibold text-gray-900 dark:text-white">
                9. Children&apos;s Privacy
              </h2>
              <p className="mt-4">
                Our website is not directed to children under the age of 13. We do not
                knowingly collect personal information from children. If you believe we
                have inadvertently collected such information, please contact us
                immediately.
              </p>
            </section>

            <section aria-labelledby="privacy-changes">
              <h2 id="privacy-changes" className="text-2xl font-semibold text-gray-900 dark:text-white">
                10. Changes to This Policy
              </h2>
              <p className="mt-4">
                We reserve the right to update this Privacy Policy at any time. Changes
                will be posted on this page with an updated effective date. Your
                continued use of the website after changes are posted constitutes your
                acceptance of the revised policy.
              </p>
            </section>

            <section aria-labelledby="privacy-contact">
              <h2 id="privacy-contact" className="text-2xl font-semibold text-gray-900 dark:text-white">
                11. Contact Us
              </h2>
              <p className="mt-4">
                If you have questions about this Privacy Policy or our data practices,
                please contact us:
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
