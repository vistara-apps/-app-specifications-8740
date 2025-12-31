export const generateMicroHabits = (goal) => {
  const { description, category, timeline } = goal;
  
  const habitTemplates = {
    health: [
      { title: 'Morning Stretch', description: 'Do 3 simple stretches when you wake up', duration: '2 min' },
      { title: 'Water First', description: 'Drink one glass of water before breakfast', duration: '1 min' },
      { title: 'Walk Break', description: 'Take a 5-minute walk during the day', duration: '5 min' },
      { title: 'Veggie Snack', description: 'Eat one serving of vegetables', duration: '5 min' },
    ],
    career: [
      { title: 'Skill Practice', description: 'Spend 10 minutes on skill development', duration: '10 min' },
      { title: 'Network Touch', description: 'Send one message to a professional contact', duration: '5 min' },
      { title: 'Learn Something', description: 'Read one article in your field', duration: '10 min' },
      { title: 'Goal Review', description: 'Review your career goals for 2 minutes', duration: '2 min' },
    ],
    learning: [
      { title: 'Study Session', description: 'Study for 15 minutes without distractions', duration: '15 min' },
      { title: 'Practice Drill', description: 'Do 5 practice problems or exercises', duration: '10 min' },
      { title: 'Review Notes', description: 'Review yesterday\'s learning for 5 minutes', duration: '5 min' },
      { title: 'Teach Back', description: 'Explain one concept to yourself or someone', duration: '5 min' },
    ],
    relationships: [
      { title: 'Quality Time', description: 'Have a 10-minute meaningful conversation', duration: '10 min' },
      { title: 'Gratitude Express', description: 'Tell someone you appreciate them', duration: '2 min' },
      { title: 'Active Listen', description: 'Practice active listening in one conversation', duration: '5 min' },
      { title: 'Reach Out', description: 'Send a thoughtful message to a friend', duration: '3 min' },
    ],
    finance: [
      { title: 'Expense Track', description: 'Log all expenses for the day', duration: '5 min' },
      { title: 'Budget Check', description: 'Review your budget for 3 minutes', duration: '3 min' },
      { title: 'Save Something', description: 'Transfer any amount to savings', duration: '2 min' },
      { title: 'Learn Finance', description: 'Read one financial tip or article', duration: '5 min' },
    ],
    creativity: [
      { title: 'Create Daily', description: 'Spend 10 minutes on creative work', duration: '10 min' },
      { title: 'Idea Capture', description: 'Write down 3 new ideas', duration: '5 min' },
      { title: 'Inspiration Hunt', description: 'Find and save one inspiring piece', duration: '5 min' },
      { title: 'Skill Practice', description: 'Practice your creative skill for 15 minutes', duration: '15 min' },
    ],
  };

  const baseHabits = habitTemplates[category] || habitTemplates.health;
  
  return baseHabits.slice(0, 4).map((habit, index) => ({
    ...habit,
    id: `habit-${Date.now()}-${index}`,
  }));
};

export const getMotivationalMessage = (streak, completedDays) => {
  const messages = {
    0: "Every journey begins with a single step. Start today! 🌟",
    1: "Amazing start! You've taken the first step. Keep going! 💪",
    3: "Three days strong! You're building momentum! 🔥",
    7: "One week complete! You're forming a real habit now! 🎯",
    14: "Two weeks! You're proving your commitment! ⭐",
    21: "21 days! Scientists say you're forming a lasting habit! 🧠",
    30: "One month! You're unstoppable! This is who you are now! 🏆",
  };

  const exactMessage = messages[streak];
  if (exactMessage) return exactMessage;

  if (streak > 30) {
    return `${streak} days! You're a habit master! Keep inspiring yourself! 👑`;
  }

  if (streak >= 7) {
    return `${streak} days and counting! Your consistency is impressive! 💎`;
  }

  return "You're doing great! Every day counts toward your goal! 🌈";
};