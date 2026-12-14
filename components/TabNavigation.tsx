"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useState } from "react";
import { works } from "@/data/works";
import { motion } from "motion/react";
import { getPostTitle } from "@/actions/notes";
import { LanguageToggle } from "@/components/LanguageToggle";
import { useLanguage } from "@/components/LanguageProvider";
import { triggerHaptic } from "@/lib/haptics";

const CATEGORY_MAP: Record<string, string> = {
  "Web Application": "webapp",
  "Hardware & Electronics": "hardware",
  "Web Site": "website",
  "Interactive Art": "interactive",
  "Graphic Design": "graphic",
  "Generative Art": "generative",
};

const getQueryParamFromCategory = (category: string): string => {
  return (
    CATEGORY_MAP[category] || category.toLowerCase().replace(/[^a-z0-9]+/g, "-")
  );
};

const noteTitleCache: Record<string, string> = {};

export const TabNavigation: React.FC = () => {
  const pathname = usePathname();
  const { lang } = useLanguage();
  const [noteTitle, setNoteTitle] = useState<string | null>(null);

  useEffect(() => {
    // Reset scroll position when pathname changes
    window.scrollTo(0, 0);
  }, [pathname]);

  const handleClick = (path: string) => {
    triggerHaptic();
    if (pathname === path) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const isActive = (path: string) => {
    if (path === "/" && pathname === "/") return true;
    if (path === "/profile" && pathname === "/profile") return true;
    if (path === "/notes" && pathname.startsWith("/notes")) return true;
    return false;
  };

  const isWorkDetail = pathname.startsWith("/works/");
  const workId = isWorkDetail
    ? pathname.split("/").filter(Boolean).pop()
    : null;
  const work = works.find((w) => w.id === workId);

  const isNoteDetail = pathname.startsWith("/notes/") && pathname !== "/notes";
  const noteSlug = isNoteDetail
    ? pathname.split("/").filter(Boolean).pop()
    : null;

  useEffect(() => {
    if (!noteSlug) {
      Promise.resolve().then(() => setNoteTitle(null));
      return;
    }

    if (noteTitleCache[noteSlug]) {
      const cached = noteTitleCache[noteSlug];
      Promise.resolve().then(() => setNoteTitle(cached));
      return;
    }

    getPostTitle(noteSlug).then((title) => {
      if (title) {
        noteTitleCache[noteSlug] = title;
        setNoteTitle(title);
      }
    });
  }, [noteSlug]);

  return (
    <div className="px-6 lg:px-8 bg-bg-primary pt-0 lg:pt-3 pb-6">
      <div className="flex items-center justify-between gap-6 w-full p-0 lg:pt-6">
        <div className="flex items-center gap-6 w-full lg:w-fit min-w-0">
          <Link
            href="/profile"
            onClick={() => handleClick("/profile")}
            className={`cursor-pointer flex-1 lg:flex-none text-sm font-medium transition-all relative overflow-hidden text-center ${
              isActive("/profile")
                ? "text-fg-primary"
                : "text-fg-secondary hover:text-fg-primary"
            }`}
          >
            Profile
          </Link>
          {isWorkDetail && work ? (
            <span className="flex-1 lg:flex-none inline-flex items-center gap-2 text-sm font-medium text-center justify-center lg:justify-start">
              <Link
                href="/"
                onClick={() => handleClick("/")}
                className="cursor-pointer text-fg-primary lg:text-fg-secondary lg:hover:text-fg-primary transition-all relative"
              >
                Works
              </Link>
              <span className="hidden lg:inline text-fg-secondary">/</span>
              <Link
                href={`/?category=${getQueryParamFromCategory(work.category)}`}
                onClick={() => triggerHaptic()}
                className="hidden lg:inline cursor-pointer text-fg-secondary hover:text-fg-primary transition-all relative"
              >
                {work.category}
              </Link>
              <span className="hidden lg:inline text-fg-secondary">/</span>
              <motion.span
                key={work.id}
                initial={{ opacity: 0, x: -4 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="hidden lg:inline text-fg-primary relative"
              >
                {work.title[lang]}
              </motion.span>
            </span>
          ) : (
            <Link
              href="/"
              onClick={() => handleClick("/")}
              className={`cursor-pointer flex-1 lg:flex-none text-sm font-medium transition-all relative overflow-hidden text-center ${
                isActive("/")
                  ? "text-fg-primary"
                  : "text-fg-secondary hover:text-fg-primary"
              }`}
            >
              Works
            </Link>
          )}
          {isNoteDetail ? (
            <span className="flex-1 lg:flex-none inline-flex items-center gap-2 text-sm font-medium text-center justify-center lg:justify-start">
              <Link
                href="/notes"
                onClick={() => handleClick("/notes")}
                className="cursor-pointer text-fg-primary lg:text-fg-secondary lg:hover:text-fg-primary transition-all relative"
              >
                Notes
              </Link>
              <span className="hidden lg:inline text-fg-secondary">/</span>
              <motion.span
                key={noteSlug || ""}
                initial={{ opacity: 0, x: -4 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="hidden lg:inline text-fg-primary relative"
              >
                {noteTitle || noteSlug}
              </motion.span>
            </span>
          ) : (
            <Link
              href="/notes"
              onClick={() => handleClick("/notes")}
              className={`cursor-pointer flex-1 lg:flex-none text-sm font-medium transition-all relative overflow-hidden text-center ${
                isActive("/notes")
                  ? "text-fg-primary"
                  : "text-fg-secondary hover:text-fg-primary"
              }`}
            >
              Notes
            </Link>
          )}
        </div>
        <div className="hidden lg:block shrink-0">
          <LanguageToggle />
        </div>
      </div>
    </div>
  );
};
