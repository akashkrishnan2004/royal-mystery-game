import { useEffect } from "react";

import confetti from "canvas-confetti";

import { Trophy, Crown, RotateCcw } from "lucide-react";

import PlayerCard from "../Components/PlayerCard";

export default function Leaderboard({ players, onRestart }) {
  const sortedPlayers = [...players].sort(
    (a, b) => b.totalPoints - a.totalPoints,
  );

  const champion = sortedPlayers[0];

  useEffect(() => {
    const duration = 3000;

    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        spread: 70,
        origin: {
          y: 0.6,
        },
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };

    frame();
  }, []);

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <div className="text-center">
        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-3xl bg-yellow-500/10">
          <Trophy size={55} className="text-yellow-400" />
        </div>

        <h1 className="mt-6 text-4xl font-black">Game Completed!</h1>

        <p className="mt-3 text-zinc-400">The kingdom has a new champion.</p>
      </div>

      {champion && (
        <div className="mt-8 rounded-3xl border border-yellow-500/20 bg-linear-to-br from-yellow-500/10 to-purple-500/10 p-6 text-center">
          <Crown size={35} className="mx-auto text-yellow-400" />

          <p className="mt-3 text-sm uppercase tracking-widest text-yellow-400">
            Champion
          </p>

          <h2 className="mt-2 text-3xl font-black">{champion.name}</h2>

          <p className="mt-3 text-4xl font-black text-yellow-400">
            {champion.totalPoints}
          </p>

          <p className="mt-1 text-sm text-zinc-500">Total Points</p>
        </div>
      )}

      <div className="mt-8 rounded-3xl border border-white/10 bg-zinc-900 p-5">
        <h2 className="text-lg font-bold">Final Leaderboard</h2>

        <div className="mt-4 space-y-3">
          {sortedPlayers.map((player, index) => (
            <PlayerCard
              key={player.id}
              player={{
                ...player,
                earnedPoints: player.totalPoints,
              }}
              index={index}
              showPoints
            />
          ))}
        </div>
      </div>

      <button
        onClick={onRestart}
        className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-purple-600 py-4 font-bold hover:bg-purple-500"
      >
        <RotateCcw size={20} />
        Play Again
      </button>
    </div>
  );
}
