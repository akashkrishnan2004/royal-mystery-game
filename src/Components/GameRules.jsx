import { X, Crown } from "lucide-react";

export default function GameRules({ onClose }) {
  const rules = [
    "The game requires at least 4 players.",
    "King, Queen, Police and Thief are mandatory roles.",
    "Additional roles can be selected before starting.",
    "Remaining players automatically become Citizens.",
    "Players secretly reveal their assigned roles one by one.",
    "Keep your role hidden from all other players.",
    "The Police must identify the Thief.",
    "If the Police guesses correctly, the Police receives Police points and the Thief receives 0.",
    "If the Police guesses incorrectly, the Police receives 0 and the original Thief receives Police points.",
    "All other roles receive their configured points.",
    "Points accumulate across all rounds.",
    "The player with the highest score at the end wins.",
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-white/10 bg-zinc-950 p-6">
        <div className="flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-xl font-bold">
            <Crown className="text-purple-400" />
            Game Rules
          </h2>

          <button
            onClick={onClose}
            className="rounded-xl p-2 hover:bg-white/10"
          >
            <X />
          </button>
        </div>

        <div className="mt-6 space-y-4">
          {rules.map((rule, index) => (
            <div key={index} className="flex gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-purple-500/10 text-sm font-bold text-purple-400">
                {index + 1}
              </span>

              <p className="text-sm leading-6 text-zinc-400">{rule}</p>
            </div>
          ))}
        </div>

        <button
          onClick={onClose}
          className="mt-7 w-full rounded-xl bg-purple-600 py-3 font-semibold hover:bg-purple-500"
        >
          Got It
        </button>
      </div>
    </div>
  );
}
