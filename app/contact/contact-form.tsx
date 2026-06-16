"use client";

import { useActionState } from "react";
import { submitContactForm, type ContactFormState } from "./actions";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { SERVICES } from "@/lib/site-content";
import { ArrowRight } from "lucide-react";

const initialState: ContactFormState = { status: "idle" };

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p role="alert" className="mt-1 text-sm text-red-600 dark:text-red-400">
      {message}
    </p>
  );
}

export function ContactForm() {
  const [state, formAction, isPending] = useActionState(
    submitContactForm,
    initialState
  );

  if (state.status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-green-200 bg-green-50 p-8 text-center dark:border-green-900/40 dark:bg-green-950/30"
      >
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/50">
          <svg
            className="h-6 w-6 text-green-600 dark:text-green-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <p className="text-lg font-semibold text-gray-900 dark:text-white">
          {state.message}
        </p>
        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
          A member of our team will follow up at the email address you provided.
        </p>
      </div>
    );
  }

  const errors = state.errors ?? {};

  return (
    <form action={formAction} noValidate aria-label="Contact form">
      <div className="grid gap-5 sm:grid-cols-2">
        {/* Name */}
        <div className="sm:col-span-1">
          <label
            htmlFor="contact-name"
            className="mb-1.5 block text-base font-medium text-gray-700 dark:text-gray-300"
          >
            Full name <span aria-hidden="true" className="text-red-500">*</span>
          </label>
          <Input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            aria-required="true"
            aria-describedby={errors.name ? "name-error" : undefined}
            aria-invalid={!!errors.name}
            placeholder="Jane Smith"
          />
          {errors.name && (
            <span id="name-error">
              <FieldError message={errors.name} />
            </span>
          )}
        </div>

        {/* Email */}
        <div className="sm:col-span-1">
          <label
            htmlFor="contact-email"
            className="mb-1.5 block text-base font-medium text-gray-700 dark:text-gray-300"
          >
            Email address <span aria-hidden="true" className="text-red-500">*</span>
          </label>
          <Input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-required="true"
            aria-describedby={errors.email ? "email-error" : undefined}
            aria-invalid={!!errors.email}
            placeholder="jane@company.com"
          />
          {errors.email && (
            <span id="email-error">
              <FieldError message={errors.email} />
            </span>
          )}
        </div>

        {/* Phone (optional) */}
        <div className="sm:col-span-1">
          <label
            htmlFor="contact-phone"
            className="mb-1.5 block text-base font-medium text-gray-700 dark:text-gray-300"
          >
            Phone number{" "}
            <span className="text-xs text-gray-400 dark:text-gray-500">
              (optional)
            </span>
          </label>
          <Input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="(555) 000-0000"
          />
        </div>

        {/* Company (optional) */}
        <div className="sm:col-span-1">
          <label
            htmlFor="contact-company"
            className="mb-1.5 block text-base font-medium text-gray-700 dark:text-gray-300"
          >
            Company{" "}
            <span className="text-xs text-gray-400 dark:text-gray-500">
              (optional)
            </span>
          </label>
          <Input
            id="contact-company"
            name="company"
            type="text"
            autoComplete="organization"
            placeholder="Acme Corp"
          />
        </div>

        {/* Service of interest */}
        <div className="sm:col-span-2">
          <label
            htmlFor="contact-service"
            className="mb-1.5 block text-base font-medium text-gray-700 dark:text-gray-300"
          >
            Service of interest{" "}
            <span className="text-xs text-gray-400 dark:text-gray-500">
              (optional)
            </span>
          </label>
          {/*
            Using a styled native <select> to avoid adding @radix-ui/react-select.
            Matches the Input component's visual style exactly.
          */}
          <select
            id="contact-service"
            name="service"
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 text-foreground"
          >
            <option value="">Select a service...</option>
            {SERVICES.map((s) => (
              <option key={s.slug} value={s.title}>
                {s.title}
              </option>
            ))}
          </select>
        </div>

        {/* Message */}
        <div className="sm:col-span-2">
          <label
            htmlFor="contact-message"
            className="mb-1.5 block text-base font-medium text-gray-700 dark:text-gray-300"
          >
            Message <span aria-hidden="true" className="text-red-500">*</span>
          </label>
          <Textarea
            id="contact-message"
            name="message"
            rows={5}
            required
            aria-required="true"
            aria-describedby={errors.message ? "message-error" : undefined}
            aria-invalid={!!errors.message}
            placeholder="Tell us a bit about your situation and what you're looking for help with."
            className="resize-y"
          />
          {errors.message && (
            <span id="message-error">
              <FieldError message={errors.message} />
            </span>
          )}
        </div>
      </div>

      {/* Honeypot — hidden from real users, caught on server */}
      <div aria-hidden="true" className="hidden">
        <input name="_hp" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="mt-6">
        <Button
          type="submit"
          size="lg"
          disabled={isPending}
          className="w-full sm:w-auto bg-gray-900 text-white hover:bg-gray-700 dark:bg-white dark:text-gray-900 dark:hover:bg-white/90"
        >
          {isPending ? "Sending..." : "Send message"}
          {!isPending && <ArrowRight className="ml-2 h-4 w-4" />}
        </Button>
      </div>

      <p className="mt-3 text-xs text-gray-400 dark:text-gray-500">
        Fields marked with <span aria-hidden="true">*</span> are required.
      </p>
    </form>
  );
}
