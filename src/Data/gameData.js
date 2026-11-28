export const DEFAULT_SCORES = {
  King: 1000,
  Queen: 800,
  Prince: 700,
  Princess: 600,
  "Prime Minister": 600,
  "Commander-in-Chief": 500,
  Police: 500,
  Treasurer: 400,
  Spy: 300,
  Citizen: 100,
  Thief: 0,
};

export const ROLES = [
  {
    name: "King",
    emoji: "👑",
    color: "yellow",
    description: "The supreme ruler of the kingdom.",
    mandatory: true,
  },
  {
    name: "Queen",
    emoji: "👸",
    color: "pink",
    description: "The queen of the kingdom.",
    mandatory: true,
  },
  {
    name: "Prince",
    emoji: "🤴",
    color: "blue",
    description: "The royal heir to the throne.",
  },
  {
    name: "Princess",
    emoji: "👑",
    color: "pink",
    description: "A royal member of the kingdom.",
  },
  {
    name: "Prime Minister",
    emoji: "🏛️",
    color: "cyan",
    description: "The head of the kingdom's government.",
  },
  {
    name: "Commander-in-Chief",
    emoji: "⚔️",
    color: "red",
    description: "The commander of the royal armed forces.",
  },
  {
    name: "Police",
    emoji: "👮",
    color: "blue",
    description: "Identify the Thief to earn points.",
    mandatory: true,
  },
  {
    name: "Treasurer",
    emoji: "💰",
    color: "green",
    description: "The keeper of the royal treasury.",
  },
  {
    name: "Spy",
    emoji: "🕵️",
    color: "purple",
    description: "A secret agent of the kingdom.",
  },
  {
    name: "Citizen",
    emoji: "🧑",
    color: "gray",
    description: "An ordinary citizen of the kingdom.",
  },
  {
    name: "Thief",
    emoji: "🦹",
    color: "red",
    description: "Avoid being identified by the Police.",
    mandatory: true,
  },
];

export const MANDATORY_ROLES = ["King", "Queen", "Police", "Thief"];

export const OPTIONAL_ROLES = [
  "Prince",
  "Princess",
  "Prime Minister",
  "Commander-in-Chief",
  "Treasurer",
  "Spy",
];

export const getRole = (roleName) => {
  return ROLES.find((role) => role.name === roleName);
};

export const shuffleArray = (array) => {
  const shuffled = [...array];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
};

export const assignRoles = (players, selectedRoles = []) => {
  const playerCount = players.length;

  const roles = [...MANDATORY_ROLES];

  selectedRoles.forEach((role) => {
    if (OPTIONAL_ROLES.includes(role) && !roles.includes(role)) {
      roles.push(role);
    }
  });

  // Ensure role count doesn't exceed player count
  if (roles.length > playerCount) {
    throw new Error("Selected roles exceed the number of players.");
  }

  // Fill remaining slots with Citizens
  while (roles.length < playerCount) {
    roles.push("Citizen");
  }

  const shuffledRoles = shuffleArray(roles);
  const shuffledPlayers = shuffleArray(players);

  return shuffledPlayers.map((player, index) => ({
    ...player,
    role: shuffledRoles[index],
    earnedPoints: 0,
  }));
};
