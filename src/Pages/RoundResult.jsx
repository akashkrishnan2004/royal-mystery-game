import { CheckCircle, XCircle, Trophy, ArrowRight } from "lucide-react";

export default function RoundResult({ result, round, totalRounds, onNext }) {
  const { thief, police, policeCorrect, policePoints, thiefPoints, players } =
    result;

  const sortedPlayers = [...players].sort(
    (a, b) => b.earnedPoints - a.earnedPoints,
  );

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <div className="text-center">
        {policeCorrect ? (
          <CheckCircle size={60} className="mx-auto text-green-400" />
        ) : (
          <XCircle size={60} className="mx-auto text-red-400" />
        )}

        <h1 className="mt-5 text-3xl font-black">
          {policeCorrect ? "Thief Captured!" : "Thief Escaped!"}
        </h1>

        <p className="mt-3 text-zinc-400">Round {round} results</p>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-blue-500/20 bg-blue-500/5 p-5">
          <p className="text-sm text-blue-400">Police</p>

          <h2 className="mt-2 text-xl font-bold">{police?.name}</h2>

          <p className="mt-4 text-3xl font-black">+{policePoints}</p>

          <p className="mt-2 text-sm text-zinc-500">
            {policeCorrect ? "Correct identification" : "Wrong identification"}
          </p>
        </div>

        <div className="rounded-2xl border border-red-500/20 bg-red-500/5 p-5">
          <p className="text-sm text-red-400">Thief</p>

          <h2 className="mt-2 text-xl font-bold">{thief?.name}</h2>

          <p className="mt-4 text-3xl font-black">+{thiefPoints}</p>

          <p className="mt-2 text-sm text-zinc-500">
            {policeCorrect
              ? "Caught! No points"
              : "Escaped! Police points transferred"}
          </p>
        </div>
      </div>

      <div className="mt-8 rounded-3xl border border-white/10 bg-zinc-900 p-5">
        <h2 className="flex items-center gap-2 text-lg font-bold">
          <Trophy className="text-yellow-400" />
          Round Scores
        </h2>

        <div className="mt-4 space-y-2">
          {sortedPlayers.map((player, index) => (
            <div
              key={player.id}
              className="flex items-center justify-between rounded-xl bg-white/3 p-3"
            >
              <div className="flex items-center gap-3">
                <span className="w-6 text-sm text-zinc-500">{index + 1}</span>

                <div>
                  <p className="font-semibold">{player.name}</p>

                  <p className="text-xs text-zinc-500">{player.role}</p>
                </div>
              </div>

              <p className="font-bold text-purple-400">
                +{player.earnedPoints}
              </p>
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={onNext}
        className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-purple-600 py-4 font-bold hover:bg-purple-500"
      >
        {round === totalRounds ? "View Final Leaderboard" : "Next Round"}

        <ArrowRight size={20} />
      </button>
    </div>
  );
}
