import { about } from "../data";
import Section from "./Section";

export default function About() {
  return (
    <Section id="about" title="About">
      <p className="max-w-2xl text-base leading-7 text-zinc-600 dark:text-zinc-400">{about.summary}</p>
    </Section>
  );
}
