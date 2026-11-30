"use client";

import { ReactNode } from "react";
import { useLang } from "@/components/layout/LanguageProvider";
import { Dictionary } from "@/lib/i18n/dictionary";

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background-subtle to-background-tint">
      <div className="container mx-auto px-4 py-16 md:py-24">{children}</div>
    </div>
  );
}

export function PageHeader({ page }: { page: keyof Dictionary["pages"] }) {
  const { t } = useLang();
  const { title, description } = t.pages[page];

  return (
    <div className="text-center mb-16 md:mb-20">
      <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-0 md:mb-2 pb-4 bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent leading-tight">
        {title}
      </h1>
      <p className="text-lg md:text-2xl text-foreground-muted max-w-5xl mx-auto leading-relaxed break-keep whitespace-pre-line">
        {description}
      </p>
    </div>
  );
}
