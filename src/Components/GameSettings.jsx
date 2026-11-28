import { X } from "lucide-react";

import { ROLES } from "../Data/gameData";

export default function GameSettings({ roleScores, onChange, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-white/10 bg-zinc-950 p-6">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold">Game Settings</h2>

            <p className="mt-1 text-sm text-zinc-500">Customize role scores</p>
          </div>

          <button
            onClick={onClose}
            className="rounded-xl p-2 hover:bg-white/10"
          >
            <X />
          </button>
        </div>

        <div className="space-y-4">
          {ROLES.map((role) => (
            <div
              key={role.name}
              className="flex items-center justify-between gap-4 rounded-xl border border-white/5 bg-white/3 p-3"
            >
              <div>
                <p className="font-medium">
                  {role.emoji} {role.name}
                </p>
              </div>

              <input
                type="number"
                min="0"
                value={roleScores[role.name] ?? 0}
                onChange={(e) =>
                  onChange((previous) => ({
                    ...previous,
                    [role.name]: Math.max(0, Number(e.target.value)),
                  }))
                }
                className="w-24 rounded-lg border border-white/10 bg-zinc-900 px-3 py-2 text-center text-white outline-none focus:border-purple-500"
              />
            </div>
          ))}
        </div>

        <button
          onClick={onClose}
          className="mt-6 w-full rounded-xl bg-purple-600 py-3 font-semibold hover:bg-purple-500"
        >
          Save Settings
        </button>
      </div>
    </div>
  );
}
