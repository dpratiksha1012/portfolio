"use client";

import { useEffect, useState } from "react";
import { profile } from "../data";
import { GithubIcon, LinkedinIcon } from "./icons";

const links = [
  { href: "#top", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#learning", label: "Learning Lab" },
  { href: "#blogs", label: "Blogs" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("#top");

  useEffect(() => {
    const sections = links
      .map((l) => document.querySelector(l.href))
      .filter((el): el is Element => !!el);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--color-line)] bg-[var(--color-ink)]/80 backdrop-blur-lg">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-sky-500 text-sm font-bold text-white">
            {profile.initials}
          </span>
          <span className="font-semibold tracking-tight text-white">{profile.name}</span>
        </a>

        <ul className="hidden gap-1 text-sm font-medium text-zinc-400 lg:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`rounded-full px-3 py-1.5 transition-colors hover:text-white ${
                  active === link.href
                    ? "bg-gradient-to-r from-violet-600 to-sky-500 text-white shadow-md shadow-violet-900/40"
                    : ""
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-1 sm:flex">
          <a
            href={profile.socials.github}
            aria-label="GitHub"
            className="flex h-9 w-9 items-center justify-center rounded-full text-zinc-400 transition-colors hover:bg-white/5 hover:text-white"
          >
            <GithubIcon className="h-4.5 w-4.5" />
          </a>
          <a
            href={profile.socials.linkedin}
            aria-label="LinkedIn"
            className="flex h-9 w-9 items-center justify-center rounded-full text-zinc-400 transition-colors hover:bg-white/5 hover:text-white"
          >
            <LinkedinIcon className="h-4.5 w-4.5" />
          </a>
        </div>

        <button
          className="flex h-9 w-9 items-center justify-center rounded-md border border-[var(--color-line)] text-zinc-300 lg:hidden"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? (
              <path d="M18 6 6 18M6 6l12 12" strokeLinecap="round" />
            ) : (
              <path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </nav>

      {open && (
        <ul className="flex flex-col gap-1 border-t border-[var(--color-line)] px-6 py-3 text-sm font-medium text-zinc-400 lg:hidden">
          {links.map((link) => (
            <li key={link.href}>
              <a className="block py-2 hover:text-white" href={link.href} onClick={() => setOpen(false)}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
