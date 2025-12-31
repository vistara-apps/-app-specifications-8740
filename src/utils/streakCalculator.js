export const calculateStreak = (completedDays) => {
  const today = new Date();
  let streak = 0;
  let currentDate = new Date(today);

  while (true) {
    const dateKey = currentDate.toISOString().split('T')[0];
    const dayData = completedDays[dateKey];

    if (!dayData) break;

    const hasCompletedHabits = Object.values(dayData.habits).some(Boolean);
    const isForgiven = dayData.forgiven;

    if (hasCompletedHabits || isForgiven) {
      streak++;
      currentDate.setDate(currentDate.getDate() - 1);
    } else {
      break;
    }
  }

  return streak;
};

export const canUseForgiveness = (forgivenessTokens) => {
  return forgivenessTokens > 0;
};

export const earnForgivenessToken = (streak) => {
  return streak > 0 && streak % 7 === 0;
};