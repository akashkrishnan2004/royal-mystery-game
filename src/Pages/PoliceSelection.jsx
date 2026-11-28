import { useState } from "react";

import PlayerCard from "../Components/PlayerCard";

export default function PoliceSelection({ players, round, onArrest }) {
  const [selectedId, setSelectedId] = useState(null);

  const police = players.find((player) => player.role === "Police");

  const suspects = players.filter((player) => player.role !== "Police");

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <div className="text-center">
        <div className="text-5xl">👮</div>

        <p className="mt-4 text-sm text-blue-400">ROUND {round}</p>

        <h1 className="mt-2 text-3xl font-black">Police Investigation</h1>

        <p className="mt-3 text-zinc-400">
          {police?.name}, identify the Thief.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {suspects.map((player, index) => (
          <PlayerCard
            key={player.id}
            player={player}
            index={index}
            selected={selectedId === player.id}
            onClick={() => setSelectedId(player.id)}
          />
        ))}
      </div>

      <button
        disabled={!selectedId}
        onClick={() => onArrest(selectedId)}
        className="mt-8 w-full rounded-xl bg-linear-to-r from-blue-600 to-purple-600 py-4 font-bold disabled:cursor-not-allowed disabled:opacity-40"
      >
        Arrest Suspect
      </button>
    </div>
  );
}
