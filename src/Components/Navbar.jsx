import { Crown, Settings, BookOpen } from "lucide-react";

export default function Navbar({ onSettings, onRules }) {
  return (
    <nav className="flex items-center justify-between border-b border-white/10 px-5 py-4 sm:px-8">
      <div className="flex items-center gap-3">
        <div className="rounded-xl bg-purple-600 p-2">
          <Crown size={22} />
        </div>

        <div>
          <h1 className="text-lg font-bold tracking-wide">Royal Mystery</h1>

          <p className="text-xs text-zinc-500">The Kingdom's Secret</p>
        </div>
      </div>

      <div className="flex gap-2">
        <button
          onClick={onRules}
          className="rounded-xl border border-white/10 p-2.5 text-zinc-400 transition hover:bg-white/5 hover:text-white"
        >
          <BookOpen size={19} />
        </button>

        <button
          onClick={onSettings}
          className="rounded-xl border border-white/10 p-2.5 text-zinc-400 transition hover:bg-white/5 hover:text-white"
        >
          <Settings size={19} />
        </button>
      </div>
    </nav>
  );
}
