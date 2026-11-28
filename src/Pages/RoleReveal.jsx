import { useState } from "react";

import { Eye, EyeOff } from "lucide-react";

import PassPhone from "../Components/PassPhone";
import PlayerCard from "../Components/PlayerCard";

import { getRole } from "../Data/gameData";

export default function RoleReveal({ players, round, onComplete }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const [showPassScreen, setShowPassScreen] = useState(true);

  const [roleVisible, setRoleVisible] = useState(false);

  const currentPlayer = players[currentIndex];

  if (!currentPlayer) return null;

  const role = getRole(currentPlayer.role);

  const handleReady = () => {
    setShowPassScreen(false);
  };

  const handleHideRole = () => {
    setRoleVisible(false);
    setShowPassScreen(true);
  };

  const handleNext = () => {
    if (currentIndex === players.length - 1) {
      onComplete();
      return;
    }

    setCurrentIndex((index) => index + 1);
    setRoleVisible(false);
    setShowPassScreen(true);
  };

  if (showPassScreen) {
    return (
      <div className="px-4 py-10">
        <PassPhone playerName={currentPlayer.name} onReady={handleReady} />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-xl px-4 py-10">
      <div className="mb-8 text-center">
        <p className="text-sm text-purple-400">ROUND {round}</p>

        <h1 className="mt-2 text-3xl font-bold">Your Secret Role</h1>

        <p className="mt-3 text-zinc-500">{currentPlayer.name}</p>
      </div>

      <div className="rounded-3xl border border-white/10 bg-zinc-900 p-6 text-center sm:p-8">
        {!roleVisible ? (
          <>
            <div className="mx-auto flex h-32 w-32 items-center justify-center rounded-3xl bg-purple-500/10 text-6xl">
              🔒
            </div>

            <h2 className="mt-6 text-xl font-bold">Your role is hidden</h2>

            <p className="mt-2 text-sm text-zinc-500">
              Tap below to reveal your secret role.
            </p>

            <button
              onClick={() => setRoleVisible(true)}
              className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-purple-600 py-4 font-semibold hover:bg-purple-500"
            >
              <Eye size={20} />
              Reveal My Role
            </button>
          </>
        ) : (
          <>
            <div className="mx-auto flex h-32 w-32 items-center justify-center rounded-3xl bg-purple-500/10 text-7xl">
              {role?.emoji}
            </div>

            <h2 className="mt-6 text-3xl font-black text-purple-300">
              {role?.name}
            </h2>

            <p className="mt-3 text-zinc-400">{role?.description}</p>

            <div className="mt-6 rounded-xl border border-white/5 bg-black/20 p-4">
              <p className="text-xs uppercase tracking-widest text-zinc-500">
                Your role points
              </p>

              <p className="mt-1 text-2xl font-bold">
                {role?.name === "Police" || role?.name === "Thief"
                  ? "Depends on the result"
                  : ""}
              </p>
            </div>

            <button
              onClick={handleHideRole}
              className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 py-3 font-semibold hover:bg-white/5"
            >
              <EyeOff size={18} />
              Hide Role
            </button>

            <button
              onClick={handleNext}
              className="mt-3 w-full rounded-xl bg-purple-600 py-4 font-semibold hover:bg-purple-500"
            >
              {currentIndex === players.length - 1
                ? "Finish Role Reveal"
                : "Next Player"}
            </button>
          </>
        )}
      </div>

      <div className="mt-6">
        <div className="mb-2 flex justify-between text-xs text-zinc-500">
          <span>Role Reveal Progress</span>

          <span>
            {currentIndex + 1}/{players.length}
          </span>
        </div>

        <div className="h-2 overflow-hidden rounded-full bg-zinc-800">
          <div
            className="h-full rounded-full bg-purple-500 transition-all"
            style={{
              width: `${((currentIndex + 1) / players.length) * 100}%`,
            }}
          />
        </div>
      </div>
    </div>
  );
}

