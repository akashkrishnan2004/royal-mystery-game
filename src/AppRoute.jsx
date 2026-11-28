import { useState } from "react";

import Navbar from "./Components/Navbar";
import GameSettings from "./Components/GameSettings";
import GameRules from "./Components/GameRules";

import Setup from "./Pages/Setup";
import RoleReveal from "./Pages/RoleReveal";
import PoliceSelection from "./Pages/PoliceSelection";
import RoundResult from "./Pages/RoundResult";
import Leaderboard from "./Pages/Leaderboard";

import useGame from "./Hooks/useGame";
import Footer from "./Components/Footer";

export default function AppRoute() {
  const game = useGame();

  const [settingsOpen, setSettingsOpen] = useState(false);

  const [rulesOpen, setRulesOpen] = useState(false);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#09090f] text-white">
      {/* Background Effects */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-purple-600/10 blur-[120px]" />

        <div className="absolute -right-40 top-1/3 h-96 w-96 rounded-full bg-pink-600/10 blur-[120px]" />

        <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-blue-600/5 blur-[120px]" />
      </div>

      {/* Navbar */}
      <Navbar
        onSettings={() => setSettingsOpen(true)}
        onRules={() => setRulesOpen(true)}
      />

      {/* Game Progress */}
      {game.phase !== "setup" && game.phase !== "leaderboard" && (
        <div className="mx-auto max-w-5xl px-4 pt-5 sm:px-8">
          <div className="flex items-center justify-between text-sm text-zinc-500">
            <span>
              Round {game.round} of {game.totalRounds}
            </span>

            <span>
              {game.phase === "reveal" && "Role Reveal"}

              {game.phase === "police" && "Police Investigation"}

              {game.phase === "result" && "Round Results"}
            </span>
          </div>

          {/* Progress Bar */}
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-zinc-800">
            <div
              className="h-full rounded-full bg-linear-to-r from-purple-500 to-pink-500 transition-all duration-500"
              style={{
                width: `${(game.round / game.totalRounds) * 100}%`,
              }}
            />
          </div>
        </div>
      )}

      {/* Main Game Content */}
      <main>
        {/* Setup */}
        {game.phase === "setup" && <Setup onStart={game.startGame} />}

        {/* Role Reveal */}
        {game.phase === "reveal" && (
          <RoleReveal
            key={game.round}
            players={game.roundPlayers}
            round={game.round}
            onComplete={game.completeReveal}
          />
        )}

        {/* Police Investigation */}
        {game.phase === "police" && (
          <PoliceSelection
            players={game.roundPlayers}
            round={game.round}
            onArrest={game.calculateResult}
          />
        )}

        {/* Round Results */}
        {game.phase === "result" && game.roundResult && (
          <RoundResult
            result={game.roundResult}
            round={game.round}
            totalRounds={game.totalRounds}
            onNext={game.nextRound}
          />
        )}

        {/* Final Leaderboard */}
        {game.phase === "leaderboard" && (
          <Leaderboard players={game.players} onRestart={game.restartGame} />
        )}
      </main>

      {/* Footer */}
      <Footer />

      {/* Settings Modal */}
      {settingsOpen && (
        <GameSettings
          roleScores={game.roleScores}
          onChange={game.setRoleScores}
          onClose={() => setSettingsOpen(false)}
        />
      )}

      {/* Rules Modal */}
      {rulesOpen && <GameRules onClose={() => setRulesOpen(false)} />}
    </div>
  );
}
