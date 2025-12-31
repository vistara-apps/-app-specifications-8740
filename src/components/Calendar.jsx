import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Heart } from 'lucide-react';
import { 
  startOfMonth, 
  endOfMonth, 
  eachDayOfInterval, 
  format, 
  isSameMonth,
  isToday,
  isFuture,
  startOfWeek,
  endOfWeek
} from 'date-fns';

const Calendar = ({ completedDays, microHabits, onUseForgiveness, forgivenessTokens }) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const calendarStart = startOfWeek(monthStart);
  const calendarEnd = endOfWeek(monthEnd);
  
  const days = eachDayOfInterval({ start: calendarStart, end: calendarEnd });

  const getDayStatus = (day) => {
    const dateKey = day.toISOString().split('T')[0];
    const dayData = completedDays[dateKey];
    
    if (!dayData) return 'empty';
    if (dayData.forgiven) return 'forgiven';
    
    const completedCount = Object.values(dayData.habits).filter(Boolean).length;
    const totalHabits = microHabits.length;
    
    if (completedCount === 0) return 'missed';
    if (completedCount === totalHabits) return 'complete';
    return 'partial';
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'complete': return 'bg-gradient-to-br from-green-500 to-emerald-500';
      case 'partial': return 'bg-gradient-to-br from-yellow-500 to-orange-500';
      case 'forgiven': return 'bg-gradient-to-br from-purple-500 to-pink-500';
      case 'missed': return 'bg-red-500/30';
      default: return 'bg-dark-300';
    }
  };

  const handleDayClick = (day) => {
    const status = getDayStatus(day);
    if (status === 'missed' && forgivenessTokens > 0 && !isFuture(day)) {
      onUseForgiveness(day);
    }
  };

  return (
    <div className="bg-dark-200 rounded-2xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold">Progress Calendar</h2>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setCurrentMonth(new Date(currentMonth.setMonth(currentMonth.getMonth() - 1)))}
            className="p-2 hover:bg-dark-300 rounded-lg transition-colors"
          >
            <ChevronLeft size={20} />
          </button>
          <span className="text-sm font-medium min-w-[120px] text-center">
            {format(currentMonth, 'MMMM yyyy')}
          </span>
          <button
            onClick={() => setCurrentMonth(new Date(currentMonth.setMonth(currentMonth.getMonth() + 1)))}
            className="p-2 hover:bg-dark-300 rounded-lg transition-colors"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-2 mb-2">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
          <div key={day} className="text-center text-xs text-gray-500 font-medium py-2">
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-2">
        {days.map((day, index) => {
          const status = getDayStatus(day);
          const isCurrentMonth = isSameMonth(day, currentMonth);
          const isCurrentDay = isToday(day);
          const canForgive = status === 'missed' && forgivenessTokens > 0 && !isFuture(day);

          return (
            <button
              key={index}
              onClick={() => handleDayClick(day)}
              disabled={!canForgive}
              className={`aspect-square rounded-lg flex flex-col items-center justify-center text-sm transition-all relative ${
                getStatusColor(status)
              } ${
                !isCurrentMonth ? 'opacity-30' : ''
              } ${
                isCurrentDay ? 'ring-2 ring-white' : ''
              } ${
                canForgive ? 'cursor-pointer hover:scale-105' : 'cursor-default'
              }`}
            >
              <span className={`font-medium ${status === 'empty' ? 'text-gray-400' : 'text-white'}`}>
                {format(day, 'd')}
              </span>
              {status === 'forgiven' && (
                <Heart size={12} className="absolute bottom-1 text-white fill-white" />
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-6 flex flex-wrap gap-3 text-xs">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-gradient-to-br from-green-500 to-emerald-500"></div>
          <span className="text-gray-400">Complete</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-gradient-to-br from-yellow-500 to-orange-500"></div>
          <span className="text-gray-400">Partial</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-gradient-to-br from-purple-500 to-pink-500"></div>
          <span className="text-gray-400">Forgiven</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-red-500/30"></div>
          <span className="text-gray-400">Missed</span>
        </div>
      </div>
    </div>
  );
};

export default Calendar;