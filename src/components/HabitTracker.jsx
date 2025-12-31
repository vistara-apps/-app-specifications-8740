import React from 'react';
import { CheckCircle2, Circle } from 'lucide-react';

const HabitTracker = ({ microHabits, completedDays, onHabitComplete }) => {
  const today = new Date();
  const todayKey = today.toISOString().split('T')[0];
  const todayData = completedDays[todayKey] || { habits: {} };

  return (
    <div className="bg-dark-200 rounded-2xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold">Today's Micro-Habits</h2>
        <div className="text-sm text-gray-400">
          {Object.values(todayData.habits).filter(Boolean).length} / {microHabits.length} completed
        </div>
      </div>

      <div className="space-y-3">
        {microHabits.map((habit, index) => {
          const isCompleted = todayData.habits[habit.id] || false;
          
          return (
            <div
              key={habit.id}
              className={`flex items-center gap-4 p-4 rounded-xl transition-all cursor-pointer ${
                isCompleted
                  ? 'bg-gradient-to-r from-purple-600/20 to-pink-600/20 border border-purple-500/30'
                  : 'bg-dark-300 hover:bg-dark-400'
              }`}
              onClick={() => onHabitComplete(today, habit.id, !isCompleted)}
            >
              <button className="flex-shrink-0">
                {isCompleted ? (
                  <CheckCircle2 size={24} className="text-purple-400" />
                ) : (
                  <Circle size={24} className="text-gray-500" />
                )}
              </button>
              
              <div className="flex-1">
                <h3 className={`font-medium ${isCompleted ? 'line-through text-gray-400' : ''}`}>
                  {habit.title}
                </h3>
                <p className="text-sm text-gray-400 mt-1">{habit.description}</p>
              </div>

              <div className="flex-shrink-0">
                <div className="text-xs text-gray-500 bg-dark-400 px-3 py-1 rounded-full">
                  {habit.duration}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {microHabits.length === 0 && (
        <div className="text-center py-12 text-gray-400">
          <p>No habits yet. Define a goal to get started!</p>
        </div>
      )}
    </div>
  );
};

export default HabitTracker;