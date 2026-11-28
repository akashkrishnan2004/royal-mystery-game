import { useState } from "react";

import { Crown, Plus, Minus, Users, Gamepad2 } from "lucide-react";

import { MANDATORY_ROLES, OPTIONAL_ROLES, ROLES } from "../Data/gameData";

export default function Setup({ onStart }) {
  const [playerCount, setPlayerCount] = useState(4);

  const [rounds, setRounds] = useState(1);

  const [names, setNames] = useState(
    Array.from({ length: 12 }, (_, i) => `Player ${i + 1}`),
  );

  const [selectedRoles, setSelectedRoles] = useState([]);

  const availableSlots = playerCount - MANDATORY_ROLES.length;

  const totalSelectedRoles = MANDATORY_ROLES.length + selectedRoles.length;

  const remainingSlots = playerCount - totalSelectedRoles;

  const toggleRole = (roleName) => {
    setSelectedRoles((previous) => {
      if (previous.includes(roleName)) {
        return previous.filter((role) => role !== roleName);
      }

      if (MANDATORY_ROLES.length + previous.length >= playerCount) {
        return previous;
      }

      return [...previous, roleName];
    });
  };

  const handleStart = () => {
    const players = names.slice(0, playerCount).map((name, index) => ({
      id: index + 1,
      name: name.trim() || `Player ${index + 1}`,
      totalPoints: 0,
    }));

    onStart({
      players,
      rounds,
      roles: selectedRoles,
    });
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-8">
      <div className="text-center">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-500/10">
          <Crown size={34} className="text-purple-400" />
        </div>

        <h1 className="text-4xl font-black sm:text-5xl">Royal Mystery</h1>

        <p className="mt-3 text-zinc-400">
          Enter the kingdom. Discover your role. Outsmart the Thief.
        </p>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {/* Player count */}
        <section className="rounded-3xl border border-white/10 bg-zinc-900/70 p-6">
          <h2 className="flex items-center gap-2 text-lg font-bold">
            <Users className="text-purple-400" />
            Players
          </h2>

          <div className="mt-6 flex items-center justify-between">
            <button
              onClick={() => setPlayerCount((p) => Math.max(4, p - 1))}
              className="rounded-xl border border-white/10 p-3 hover:bg-white/5"
            >
              <Minus />
            </button>

            <span className="text-4xl font-black text-purple-400">
              {playerCount}
            </span>

            <button
              onClick={() => setPlayerCount((p) => Math.min(12, p + 1))}
              className="rounded-xl border border-white/10 p-3 hover:bg-white/5"
            >
              <Plus />
            </button>
          </div>

          <p className="mt-4 text-center text-sm text-zinc-500">
            Minimum 4 · Maximum 12 players
          </p>
        </section>

        {/* Rounds */}
        <section className="rounded-3xl border border-white/10 bg-zinc-900/70 p-6">
          <h2 className="flex items-center gap-2 text-lg font-bold">
            <Gamepad2 className="text-purple-400" />
            Rounds
          </h2>

          <div className="mt-6 flex items-center justify-between">
            <button
              onClick={() => setRounds((r) => Math.max(1, r - 1))}
              className="rounded-xl border border-white/10 p-3 hover:bg-white/5"
            >
              <Minus />
            </button>

            <span className="text-4xl font-black text-purple-400">
              {rounds}
            </span>

            <button
              onClick={() => setRounds((r) => Math.min(20, r + 1))}
              className="rounded-xl border border-white/10 p-3 hover:bg-white/5"
            >
              <Plus />
            </button>
          </div>

          <p className="mt-4 text-center text-sm text-zinc-500">
            Maximum 20 rounds
          </p>
        </section>
      </div>

      {/* Role selection */}
      <section className="mt-6 rounded-3xl border border-white/10 bg-zinc-900/70 p-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-bold">Choose Roles</h2>

            <p className="mt-1 text-sm text-zinc-500">
              Select additional roles for this game.
            </p>
          </div>

          <div className="rounded-xl bg-purple-500/10 px-4 py-2 text-sm text-purple-300">
            {totalSelectedRoles}/{playerCount} roles
          </div>
        </div>

        {/* Mandatory roles */}
        <h3 className="mt-6 text-sm font-semibold uppercase tracking-wider text-zinc-500">
          Mandatory Roles
        </h3>

        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {MANDATORY_ROLES.map((roleName) => {
            const role = ROLES.find((r) => r.name === roleName);

            return (
              <div
                key={roleName}
                className="rounded-xl border border-purple-500/20 bg-purple-500/5 p-4 text-center"
              >
                <span className="text-2xl">{role.emoji}</span>

                <p className="mt-2 text-sm font-semibold">{role.name}</p>

                <span className="mt-1 text-xs text-purple-400">Required</span>
              </div>
            );
          })}
        </div>

        {/* Optional roles */}
        <h3 className="mt-7 text-sm font-semibold uppercase tracking-wider text-zinc-500">
          Additional Roles
        </h3>

        <div className="mt-3 grid grid-cols-2 gap-3 text-center sm:grid-cols-3 ">
          {OPTIONAL_ROLES.map((roleName) => {
            const role = ROLES.find((r) => r.name === roleName);

            const isSelected = selectedRoles.includes(roleName);

            const disabled = !isSelected && totalSelectedRoles >= playerCount;

            return (
              <button
                key={roleName}
                onClick={() => toggleRole(roleName)}
                disabled={disabled}
                className={`rounded-xl border p-4 text-left transition ${
                  isSelected
                    ? "border-purple-500 bg-purple-500/10"
                    : "border-white/10 bg-zinc-950 hover:border-white/20"
                } ${disabled ? "cursor-not-allowed opacity-40" : ""}`}
              >
                <span className="text-2xl">{role.emoji}</span>

                <p className="mt-2 text-sm font-semibold">{role.name}</p>

                <p className="mt-1 text-xs text-zinc-500">
                  {isSelected ? "Selected" : "Tap to add"}
                </p>
              </button>
            );
          })}
        </div>

        <div className="mt-5 rounded-xl bg-white/3 p-4">
          <p className="text-sm text-zinc-400">
            Remaining{" "}
            <span className="font-bold text-white">{remainingSlots}</span>{" "}
            player slots will be assigned as Citizens.
          </p>
        </div>
      </section>

      {/* Player names */}
      <section className="mt-6 rounded-3xl border border-white/10 bg-zinc-900/70 p-6">
        <h2 className="text-xl font-bold">Player Names</h2>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {names.slice(0, playerCount).map((name, index) => (
            <div key={index} className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-purple-500/10 text-sm font-bold text-purple-400">
                {index + 1}
              </span>

              <input
                value={name}
                onChange={(e) => {
                  const updated = [...names];

                  updated[index] = e.target.value;

                  setNames(updated);
                }}
                placeholder={`Player ${index + 1}`}
                className="w-full rounded-xl border border-white/10 bg-zinc-950 px-4 py-3 text-sm outline-none focus:border-purple-500"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Start */}
      <button
        onClick={handleStart}
        className="mt-8 w-full rounded-2xl bg-linear-to-r from-purple-600 to-pink-600 py-4 text-lg font-bold transition hover:opacity-90"
      >
        Start Game
      </button>
    </div>
  );
}

