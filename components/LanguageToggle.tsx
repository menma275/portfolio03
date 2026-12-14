"use client";

import React from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { triggerHaptic } from "@/lib/haptics";

export const LanguageToggle: React.FC = () => {
  const { lang, toggleLang } = useLanguage();

  const handleClick = () => {
    triggerHaptic();
    toggleLang();
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Switch language"
      className="inline-flex items-center font-mono text-xs text-fg-secondary cursor-pointer group whitespace-nowrap"
    >
      <span
        className={`text-xs transition-colors ${
          lang === "ja"
            ? "text-fg-primary group-hover:text-fg-secondary"
            : "text-fg-secondary group-hover:text-fg-primary"
        }`}
      >
        JA
      </span>
      <span className="text-xs text-fg-secondary">&nbsp;/&nbsp;</span>
      <span
        className={`text-xs transition-colors ${
          lang === "en"
            ? "text-fg-primary group-hover:text-fg-secondary"
            : "text-fg-secondary group-hover:text-fg-primary"
        }`}
      >
        EN
      </span>
    </button>
  );
};
