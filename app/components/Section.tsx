import Reveal from "./Reveal";

export default function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="mx-auto max-w-4xl scroll-mt-20 px-6 py-14">
      <Reveal>
        <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">{title}</h2>
        <div className="mt-1 h-1 w-10 rounded-full bg-gradient-to-r from-violet-500 to-blue-500" />
      </Reveal>
      <Reveal delay={0.1} className="mt-6">
        {children}
      </Reveal>
    </section>
  );
}
