"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Lock } from "lucide-react";

export function ClientPortalContent() {
  return (
    <div className="flex flex-col">
      {/* Header band */}
      <section className="bg-gray-950 pt-36 pb-20">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10">
            <Lock className="h-8 w-8 text-white" aria-hidden="true" />
          </div>
          <h1 className="font-heading text-5xl font-normal tracking-tight text-white sm:text-6xl">
            Client Portal
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-xl text-white/60">
            Secure document sharing and communication for Northcrest Advisors
            clients. Sign in below or contact us to set up your access.
          </p>
        </div>
      </section>

      {/* Login card */}
      <section className="py-20">
        <div className="mx-auto max-w-md px-6">
          <div className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm dark:border-white/10 dark:bg-gray-900/50">
            <h2 className="mb-1 text-2xl font-semibold tracking-tight text-gray-900 dark:text-white">
              Sign in
            </h2>
            <p className="mb-6 text-base text-gray-500 dark:text-gray-400">
              Enter your credentials to access your client account.
            </p>

            {/*
              PLACEHOLDER — this form does not submit to a real auth provider.
              Wire to your identity provider (e.g. Clerk, Auth0, NextAuth) when ready.
            */}
            <form
              onSubmit={(e) => e.preventDefault()}
              aria-label="Client portal sign in"
            >
              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="portal-email"
                    className="mb-1.5 block text-base font-medium text-gray-700 dark:text-gray-300"
                  >
                    Email address
                  </label>
                  <Input
                    id="portal-email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@company.com"
                    disabled
                    aria-describedby="portal-placeholder-note"
                  />
                </div>
                <div>
                  <label
                    htmlFor="portal-password"
                    className="mb-1.5 block text-base font-medium text-gray-700 dark:text-gray-300"
                  >
                    Password
                  </label>
                  <Input
                    id="portal-password"
                    type="password"
                    autoComplete="current-password"
                    placeholder="••••••••"
                    disabled
                    aria-describedby="portal-placeholder-note"
                  />
                </div>
              </div>

              <Button
                type="submit"
                className="mt-6 w-full bg-gray-900 text-white hover:bg-gray-700 dark:bg-white dark:text-gray-900 dark:hover:bg-white/90"
                disabled
              >
                Sign in
              </Button>
            </form>

            <p
              id="portal-placeholder-note"
              className="mt-4 rounded-lg bg-amber-50 px-4 py-3 text-xs text-amber-800 dark:bg-amber-950/40 dark:text-amber-300"
            >
              This is a placeholder portal. Authentication is not yet active.
              Contact us to set up your access.
            </p>

            <div className="mt-6 text-center">
              <Link
                href="/contact"
                className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors dark:text-gray-400 dark:hover:text-white"
              >
                Contact us for access &rarr;
              </Link>
            </div>
          </div>

          {/* Security note */}
          <p className="mt-6 text-center text-xs text-gray-400 dark:text-gray-500">
            Your account and documents are protected with industry-standard
            encryption. Never share your password with anyone.
          </p>
        </div>
      </section>
    </div>
  );
}
