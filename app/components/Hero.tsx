import { profile } from "../data";

export default function Hero() {
  return (
    <section id="top" className="mx-auto max-w-4xl px-6 pb-16 pt-20 sm:pt-28">
      <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">{profile.location}</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-5xl">
        {profile.name}
      </h1>
      <p className="mt-2 text-lg font-medium text-zinc-600 dark:text-zinc-400">{profile.role}</p>
      <p className="mt-6 max-w-xl text-base leading-7 text-zinc-600 dark:text-zinc-400">{profile.tagline}</p>

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <a
          href="#contact"
          className="rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
        >
          Get in touch
        </a>
        <a
          href={profile.resumeUrl}
          className="rounded-full border border-zinc-200 px-5 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-900"
        >
          Download Resume
        </a>
        <div className="flex gap-4 text-sm font-medium text-zinc-500 dark:text-zinc-400">
          {profile.socials.map((s) => (
            <a key={s.label} href={s.href} className="transition-colors hover:text-zinc-950 dark:hover:text-zinc-50">
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
