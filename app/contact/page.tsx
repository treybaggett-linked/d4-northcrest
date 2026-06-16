import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { ContactForm } from "./contact-form";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Northcrest Advisors. Book a free 30-minute consultation or send us a message and we'll respond within one business day.",
};

const CONTACT_DETAILS = [
  {
    icon: MapPin,
    label: "Office address",
    lines: ["1200 Commerce Drive, Suite 400", "Northcrest, ST 00000"],
  },
  {
    icon: Phone,
    label: "Phone",
    lines: ["(555) 000-0000"],
    href: "tel:+15550000000",
  },
  {
    icon: Mail,
    label: "Email",
    lines: ["info@northcrestadvisors.com"],
    href: "mailto:info@northcrestadvisors.com",
  },
  {
    icon: Clock,
    label: "Office hours",
    lines: ["Monday – Friday: 8:00 am – 5:30 pm", "Saturday – Sunday: Closed"],
  },
];

export default function ContactPage() {
  return (
    <div className="flex flex-col">
      {/* Header band */}
      <section className="bg-gray-950 pt-36 pb-20">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <Badge variant="outline" className="mb-6 border-white/20 text-white/70">
            Get in Touch
          </Badge>
          <h1 className="font-heading text-5xl font-normal tracking-tight text-white sm:text-6xl md:text-7xl">
            Let&apos;s talk.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-xl text-white/60">
            Book a free 30-minute consultation or send us a message. We respond
            to every inquiry within one business day.
          </p>
        </div>
      </section>

      {/* Main content */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-16 lg:grid-cols-3 lg:items-start">
            {/* Contact info sidebar */}
            <aside className="lg:col-span-1">
              <h2 className="mb-8 text-2xl font-semibold tracking-tight text-gray-900 dark:text-white">
                Contact information
              </h2>
              <ul className="space-y-8">
                {CONTACT_DETAILS.map(({ icon: Icon, label, lines, href }) => (
                  <li key={label} className="flex items-start gap-4">
                    <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gray-100 dark:bg-gray-800">
                      <Icon className="h-5 w-5 text-gray-600 dark:text-gray-400" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500">
                        {label}
                      </p>
                      {lines.map((line, i) =>
                        href && i === 0 ? (
                          <a
                            key={i}
                            href={href}
                            className="mt-1 block text-base text-gray-700 hover:text-gray-900 transition-colors dark:text-gray-300 dark:hover:text-white"
                          >
                            {line}
                          </a>
                        ) : (
                          <p
                            key={i}
                            className="mt-1 text-base text-gray-700 dark:text-gray-300"
                          >
                            {line}
                          </p>
                        )
                      )}
                    </div>
                  </li>
                ))}
              </ul>

              {/* Map placeholder */}
              <div
                className="mt-10 overflow-hidden rounded-2xl border border-gray-100 dark:border-white/10"
                aria-label="Office location placeholder map"
              >
                <div className="flex aspect-[4/3] items-center justify-center bg-gray-100 dark:bg-gray-800">
                  <div className="text-center px-6">
                    <MapPin
                      className="mx-auto mb-2 h-8 w-8 text-gray-400 dark:text-gray-500"
                      aria-hidden="true"
                    />
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      1200 Commerce Drive, Suite 400
                    </p>
                    <p className="text-sm text-gray-400 dark:text-gray-500">
                      Northcrest, ST 00000
                    </p>
                  </div>
                </div>
              </div>
            </aside>

            {/* Form panel */}
            <div className="lg:col-span-2">
              <h2 className="mb-8 text-2xl font-semibold tracking-tight text-gray-900 dark:text-white">
                Send us a message
              </h2>
              <div className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm dark:border-white/10 dark:bg-gray-900/50">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
