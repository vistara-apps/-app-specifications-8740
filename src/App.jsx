import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import GoalDefinition from './components/GoalDefinition';
import HabitTracker from './components/HabitTracker';
import ProgressRing from './components/ProgressRing';
import Calendar from './components/Calendar';
import { generateMicroHabits, getMotivationalMessage } from './utils/habitGenerator';
import { calculateStreak, canUseForgiveness } from './utils/streakCalculator';

function App() {
  const [currentView, setCurrentView] = useState('goal');
  const [goal, setGoal] = useState(null);
  const [microHabits, setMicroHabits] = useState([]);
  const [completedDays, setCompletedDays] = useState({});
  const [forgivenessTokens, setForgivenessTokens] = useState(3);
  const [streak, setStreak] = useState(0);
  const [motivationalMessage, setMotivationalMessage] = useState('');

  useEffect(() => {
    const savedData = localStorage.getItem('goalTrackerData');
    if (savedData) {
      const data = JSON.parse(savedData);
      setGoal(data.goal);
      setMicroHabits(data.microHabits || []);
      setCompletedDays(data.completedDays || {});
      setForgivenessTokens(data.forgivenessTokens ?? 3);
    }
  }, []);

  useEffect(() => {
    if (goal) {
      const data = {
        goal,
        microHabits,
        completedDays,
        forgivenessTokens,
      };
      localStorage.setItem('goalTrackerData', JSON.stringify(data));
      
      const currentStreak = calculateStreak(completedDays);
      setStreak(currentStreak);
      setMotivationalMessage(getMotivationalMessage(currentStreak, completedDays));
    }
  }, [goal, microHabits, completedDays, forgivenessTokens]);

  const handleGoalSubmit = (goalData) => {
    setGoal(goalData);
    const habits = generateMicroHabits(goalData);
    setMicroHabits(habits);
    setCurrentView('tracker');
  };

  const handleHabitComplete = (date, habitId, completed) => {
    setCompletedDays(prev => {
      const dateKey = date.toISOString().split('T')[0];
      const dayData = prev[dateKey] || { habits: {}, forgiven: false };
      
      return {
        ...prev,
        [dateKey]: {
          ...dayData,
          habits: {
            ...dayData.habits,
            [habitId]: completed,
          },
        },
      };
    });
  };

  const handleUseForgiveness = (date) => {
    if (canUseForgiveness(forgivenessTokens)) {
      const dateKey = date.toISOString().split('T')[0];
      setCompletedDays(prev => ({
        ...prev,
        [dateKey]: {
          ...prev[dateKey],
          forgiven: true,
        },
      }));
      setForgivenessTokens(prev => prev - 1);
    }
  };

  const getCompletionPercentage = () => {
    const today = new Date().toISOString().split('T')[0];
    const todayData = completedDays[today];
    if (!todayData || !microHabits.length) return 0;
    
    const completed = Object.values(todayData.habits).filter(Boolean).length;
    return Math.round((completed / microHabits.length) * 100);
  };

  return (
    <div className="flex min-h-screen bg-dark-100">
      <Sidebar currentView={currentView} onViewChange={setCurrentView} />
      
      <main className="flex-1 p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 sm:mb-8 gap-4">
            <h1 className="text-2xl sm:text-3xl font-bold">
              {currentView === 'goal' ? 'Goal Definition' : 'Habit Tracker'}
            </h1>
            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-400">Forgiveness Tokens</span>
              <div className="flex gap-1">
                {[...Array(3)].map((_, i) => (
                  <div
                    key={i}
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                      i < forgivenessTokens
                        ? 'bg-gradient-to-br from-purple-500 to-pink-500'
                        : 'bg-dark-300'
                    }`}
                  >
                    {i < forgivenessTokens ? '✓' : ''}
                  </div>
                ))}
              </div>
            </div>
          </header>

          {currentView === 'goal' ? (
            <GoalDefinition onSubmit={handleGoalSubmit} initialGoal={goal} />
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                <HabitTracker
                  microHabits={microHabits}
                  completedDays={completedDays}
                  onHabitComplete={handleHabitComplete}
                />
                
                <Calendar
                  completedDays={completedDays}
                  microHabits={microHabits}
                  onUseForgiveness={handleUseForgiveness}
                  forgivenessTokens={forgivenessTokens}
                />
              </div>

              <div className="space-y-6">
                <div className="bg-dark-200 rounded-2xl p-6">
                  <h3 className="text-lg font-semibold mb-4">Today's Progress</h3>
                  <div className="flex justify-center mb-4">
                    <ProgressRing percentage={getCompletionPercentage()} size={180} />
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold mb-2">{streak}</div>
                    <div className="text-sm text-gray-400">Day Streak</div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl p-6">
                  <h3 className="text-lg font-semibold mb-3">Motivation</h3>
                  <p className="text-sm leading-relaxed">{motivationalMessage}</p>
                </div>

                {goal && (
                  <div className="bg-dark-200 rounded-2xl p-6">
                    <h3 className="text-lg font-semibold mb-3">Your Goal</h3>
                    <p className="text-sm text-gray-300 mb-4">{goal.description}</p>
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs">
                        <span className="text-gray-400">Timeline</span>
                        <span className="text-white">{goal.timeline}</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-gray-400">Priority</span>
                        <span className="text-white capitalize">{goal.priority}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;