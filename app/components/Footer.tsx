import { profile } from "../data";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--color-line)] px-6 py-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 text-sm text-zinc-500 sm:flex-row">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-gradient-to-br from-violet-500 to-sky-500 text-[10px] font-bold text-white">
            {profile.initials}
          </span>
          <span>© 2026 {profile.name}. All rights reserved.</span>
        </div>
        <div className="flex items-center gap-4 text-zinc-500">
          <span>Build</span>
          <span>Learn</span>
          <span>Innovate</span>
        </div>
        <span>Made with ❤ for the AI Community</span>
      </div>
    </footer>
  );
}
