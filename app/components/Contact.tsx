import { Mail } from "lucide-react";
import { profile } from "../data";
import Section from "./Section";
import { socialIcons } from "./icons";

export default function Contact() {
  return (
    <Section id="contact" title="Contact">
      <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-gradient-to-br from-zinc-50 to-white p-8 dark:border-zinc-800 dark:from-zinc-900 dark:to-black">
        <p className="max-w-xl text-base leading-7 text-zinc-600 dark:text-zinc-400">
          Have a project in mind or just want to say hi? Feel free to reach out.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-zinc-700 hover:shadow-lg dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            <Mail className="h-4 w-4" />
            {profile.email}
          </a>
          <div className="flex gap-1">
            {profile.socials.map((s) => {
              const Icon = socialIcons[s.icon];
              return (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full text-zinc-500 transition-all hover:-translate-y-0.5 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-50"
                >
                  {Icon && <Icon className="h-5 w-5" />}
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </Section>
  );
}
