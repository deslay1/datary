"use client";

import Image from "next/image";
import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ArrowRight, Linkedin } from "lucide-react";
import RoughDivider from "@/components/RoughDivider";

export default function Home() {
  const t = useTranslations();
  const locale = useLocale();

  return (
    <div className="relative min-h-screen">
      {/* Header */}
      <header className="fixed left-0 right-0 top-0 z-50 flex items-center justify-between px-8 py-6 lg:px-12">
        <p className="text-lg font-semibold tracking-wide text-white lg:text-xl">
          Datary
        </p>
        <div className="flex gap-3 rounded-full bg-[#2d2318] px-4 py-2">
          <Link
            href="/"
            locale="en"
            className={`text-sm transition-colors ${
              locale === "en"
                ? "text-white font-medium"
                : "text-white/50 hover:text-white"
            }`}
          >
            EN
          </Link>
          <Link
            href="/"
            locale="sv"
            className={`text-sm transition-colors ${
              locale === "sv"
                ? "text-white font-medium"
                : "text-white/50 hover:text-white"
            }`}
          >
            SV
          </Link>
        </div>
      </header>

      {/* Main Split Layout */}
      <main className="relative flex min-h-[calc(100vh-80px)] flex-col lg:flex-row">
        {/* Left Panel - Consulting */}
        <div className="relative flex min-h-[60vh] flex-1 flex-col justify-center bg-[#2d2318] px-6 pb-16 pt-28 text-white sm:px-8 lg:px-16 lg:py-24 xl:px-24">
          <div className="relative z-10 ml-auto max-w-md lg:mr-8">
            <h2 className="mb-6 font-[family-name:var(--font-playfair)] text-4xl font-normal tracking-tight lg:text-5xl">
              {t("consulting.title")}
            </h2>
            <p className="mb-8 text-lg text-white/70">
              {t("consulting.description")}
            </p>
            <ul className="mb-10 space-y-3">
              {(t.raw("consulting.services") as string[]).map(
                (service, index) => (
                  <li
                    key={index}
                    className="flex items-center gap-3 text-white/80"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                    {service}
                  </li>
                )
              )}
            </ul>
            <a
              href="mailto:osama.eldawebi@gmail.com"
              className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-[#2d2318] transition-all hover:bg-white/90"
            >
              {t("consulting.cta")}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>

        {/* Hand-drawn Rough Divider */}
        <RoughDivider />

        {/* Right Panel - Platform */}
        <div className="relative flex min-h-[50vh] flex-1 flex-col justify-center bg-[#f8f7f4] px-6 py-16 sm:px-8 lg:py-24 lg:pl-24 lg:pr-16 xl:pl-32 xl:pr-24">
          <div className="relative z-10 mr-auto max-w-md">
            <p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-foreground/50">
              {t("platform.title")}
            </p>
            <h2 className="mb-6 font-[family-name:var(--font-playfair)] text-4xl font-normal tracking-tight text-foreground lg:text-5xl">
              {t("platform.subtitle")}
            </h2>
            <p className="mb-10 text-lg text-foreground/70">
              {t("platform.description")}
            </p>
            <a
              href="https://utforskadata.se"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-[#2d2318] px-6 py-3 text-sm font-medium text-white transition-all hover:bg-[#2d2318]/90"
            >
              {t("platform.cta")}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </main>

      {/* Profile Section */}
      <footer className="relative z-30 bg-[#2d2318]">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-8 px-8 py-16 lg:flex-row lg:justify-between">
          <Image
            src="/osama_Dec24.JPG"
            alt="Osama Eldawebi"
            width={120}
            height={120}
            className="rounded-full object-cover ring-4 ring-white/20"
          />
          <div className="flex flex-1 flex-col items-center gap-4 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
            <div className="text-center lg:text-left">
              <p className="mb-2 text-2xl font-medium text-white lg:text-3xl">
                Osama Eldawebi
              </p>
              <a
                href="https://linkedin.com/in/osama-eldawebi"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-base text-white/70 transition-colors hover:text-white"
              >
                <Linkedin className="h-5 w-5" />
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
