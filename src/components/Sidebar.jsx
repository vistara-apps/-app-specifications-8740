import React from 'react';
import { Target, Calendar, TrendingUp, Settings } from 'lucide-react';

const Sidebar = ({ currentView, onViewChange }) => {
  const menuItems = [
    { id: 'goal', icon: Target, label: 'Goal' },
    { id: 'tracker', icon: Calendar, label: 'Tracker' },
    { id: 'progress', icon: TrendingUp, label: 'Progress' },
    { id: 'settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <aside className="w-16 sm:w-20 lg:w-64 bg-dark-200 border-r border-dark-300 flex flex-col">
      <div className="p-4 lg:p-6 border-b border-dark-300">
        <h2 className="hidden lg:block text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          Goal Tracker
        </h2>
        <div className="lg:hidden w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
          <Target size={20} />
        </div>
      </div>

      <nav className="flex-1 p-2 lg:p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            
            return (
              <li key={item.id}>
                <button
                  onClick={() => onViewChange(item.id)}
                  className={`w-full flex items-center gap-3 px-3 lg:px-4 py-3 rounded-xl transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                      : 'text-gray-400 hover:bg-dark-300 hover:text-white'
                  }`}
                >
                  <Icon size={20} />
                  <span className="hidden lg:block">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="p-4 border-t border-dark-300">
        <div className="hidden lg:block text-xs text-gray-500 text-center">
          v1.0.0
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;