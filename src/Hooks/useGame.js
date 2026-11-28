import { useState } from "react";

import { DEFAULT_SCORES, assignRoles } from "../Data/gameData";

import { calculateRoundScores, updateTotalScores } from "../Utils/scoring";

const useGame = () => {
  const [phase, setPhase] = useState("setup");

  const [players, setPlayers] = useState([]);

  const [roundPlayers, setRoundPlayers] = useState([]);

  const [round, setRound] = useState(1);

  const [totalRounds, setTotalRounds] = useState(1);

  const [roleScores, setRoleScores] = useState({
    ...DEFAULT_SCORES,
  });

  const [selectedRoles, setSelectedRoles] = useState([]);

  const [roundResult, setRoundResult] = useState(null);

  const [gameHistory, setGameHistory] = useState([]);

  const startGame = ({ players: initialPlayers, rounds, roles }) => {
    setPlayers(
      initialPlayers.map((player) => ({
        ...player,
        totalPoints: 0,
      })),
    );

    setTotalRounds(rounds);
    setSelectedRoles(roles || []);
    setRound(1);
    setGameHistory([]);
    setRoundResult(null);

    const assignedPlayers = assignRoles(initialPlayers, roles || []);

    setRoundPlayers(assignedPlayers);

    setPhase("reveal");
  };

  const completeReveal = () => {
    setPhase("police");
  };

  const calculateResult = (selectedPlayerId) => {
    const result = calculateRoundScores(
      roundPlayers,
      selectedPlayerId,
      roleScores,
    );

    setRoundResult(result);

    const updatedPlayers = updateTotalScores(players, result.players);

    setPlayers(updatedPlayers);

    setGameHistory((previous) => [
      ...previous,
      {
        round,
        result,
      },
    ]);

    setPhase("result");
  };

  const nextRound = () => {
    if (round >= totalRounds) {
      setPhase("leaderboard");
      return;
    }

    const nextRoundNumber = round + 1;

    setRound(nextRoundNumber);

    const assignedPlayers = assignRoles(players, selectedRoles);

    setRoundPlayers(assignedPlayers);
    setRoundResult(null);

    setPhase("reveal");
  };

  const restartGame = () => {
    setPhase("setup");
    setPlayers([]);
    setRoundPlayers([]);
    setRound(1);
    setTotalRounds(1);
    setRoundResult(null);
    setGameHistory([]);
    setSelectedRoles([]);
  };

  return {
    phase,
    players,
    roundPlayers,
    round,
    totalRounds,
    roleScores,
    selectedRoles,
    roundResult,
    gameHistory,

    setRoleScores,

    startGame,
    completeReveal,
    calculateResult,
    nextRound,
    restartGame,
  };
};

export default useGame;
