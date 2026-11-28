export const calculateRoundScores = (players, selectedPlayerId, roleScores) => {
  const thief = players.find((player) => player.role === "Thief");

  const police = players.find((player) => player.role === "Police");

  const policeCorrect = selectedPlayerId === thief?.id;

  const policePoints = policeCorrect ? roleScores.Police : 0;

  const thiefPoints = policeCorrect ? 0 : roleScores.Police;

  const updatedPlayers = players.map((player) => {
    let earnedPoints = roleScores[player.role] ?? 0;

    if (player.role === "Police") {
      earnedPoints = policePoints;
    }

    if (player.role === "Thief") {
      earnedPoints = thiefPoints;
    }

    return {
      ...player,
      earnedPoints,
    };
  });

  return {
    thief,
    police,
    policeCorrect,
    policePoints,
    thiefPoints,
    selectedPlayerId,
    players: updatedPlayers,
  };
};

export const updateTotalScores = (currentPlayers, roundPlayers) => {
  return currentPlayers.map((player) => {
    const roundPlayer = roundPlayers.find((p) => p.id === player.id);

    return {
      ...player,
      totalPoints: player.totalPoints + (roundPlayer?.earnedPoints ?? 0),
    };
  });
};

// // Example
// | Role | Police correct | Police incorrect |
// |---|---:|---:|
// | King | 1000 | 1000 |
// | Queen | 800 | 800 |
// | Police | 500 | 0 |
// | Thief | 0 | 500 |
// | Citizen | 100 | 100 |
