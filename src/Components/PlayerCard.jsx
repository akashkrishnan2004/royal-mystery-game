import { getRole } from "../Data/gameData";

export default function PlayerCard({
  player,
  index,
  selected = false,
  revealed = false,
  showRole = false,
  showPoints = false,
  onClick,
  disabled = false,
}) {
  const role = getRole(player.role);

  const points = showPoints
    ? (player.earnedPoints ?? player.totalPoints ?? 0)
    : 0;

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`w-full rounded-2xl border p-4 text-left transition-all ${
        selected
          ? "border-purple-500 bg-purple-500/10 ring-2 ring-purple-500/20"
          : "border-white/10 bg-zinc-900 hover:border-white/20"
      } ${disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"}`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 font-semibold">
            {showRole && revealed
              ? role?.emoji
              : player.name.charAt(0).toUpperCase()}
          </div>

          <div>
            <p className="font-semibold text-white">{player.name}</p>

            <p className="text-xs text-zinc-500">Player {index + 1}</p>
          </div>
        </div>

        {showPoints && (
          <span className="font-bold text-purple-400">+{points}</span>
        )}
      </div>

      {showRole && revealed && role && (
        <div className="mt-4 border-t border-white/10 pt-3">
          <p className="text-sm font-semibold text-purple-300">
            {role.emoji} {role.name}
          </p>

          <p className="mt-1 text-xs text-zinc-500">{role.description}</p>
        </div>
      )}
    </button>
  );
}
