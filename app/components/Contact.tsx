import { profile } from "../data";
import Section from "./Section";

export default function Contact() {
  return (
    <Section id="contact" title="Contact">
      <p className="max-w-xl text-base leading-7 text-zinc-600 dark:text-zinc-400">
        Have a project in mind or just want to say hi? Feel free to reach out.
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <a
          href={`mailto:${profile.email}`}
          className="rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
        >
          {profile.email}
        </a>
        <div className="flex gap-4 text-sm font-medium text-zinc-500 dark:text-zinc-400">
          {profile.socials.map((s) => (
            <a key={s.label} href={s.href} className="transition-colors hover:text-zinc-950 dark:hover:text-zinc-50">
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </Section>
  );
}
