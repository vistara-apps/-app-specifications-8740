import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';

const GoalDefinition = ({ onSubmit, initialGoal }) => {
  const [formData, setFormData] = useState(initialGoal || {
    description: '',
    category: 'health',
    timeline: '3 months',
    priority: 'high',
    values: [],
  });

  const categories = ['health', 'career', 'relationships', 'learning', 'finance', 'creativity'];
  const timelines = ['1 month', '3 months', '6 months', '1 year'];
  const priorities = ['low', 'medium', 'high'];
  const valueOptions = [
    'Growth', 'Health', 'Connection', 'Achievement', 'Freedom', 
    'Creativity', 'Security', 'Adventure', 'Balance', 'Impact'
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.description.trim()) {
      onSubmit(formData);
    }
  };

  const toggleValue = (value) => {
    setFormData(prev => ({
      ...prev,
      values: prev.values.includes(value)
        ? prev.values.filter(v => v !== value)
        : [...prev.values, value],
    }));
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-dark-200 rounded-2xl p-6 sm:p-8 mb-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
            <Sparkles size={24} />
          </div>
          <div>
            <h2 className="text-xl font-bold">Define Your Goal</h2>
            <p className="text-sm text-gray-400">Let's break it down into micro-habits</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">What do you want to achieve?</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="e.g., Run a marathon, Learn Spanish, Build a side business..."
              className="w-full bg-dark-300 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 min-h-[100px] resize-none"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Category</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full bg-dark-300 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat} className="bg-dark-300">
                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Timeline</label>
              <select
                value={formData.timeline}
                onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                className="w-full bg-dark-300 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                {timelines.map(time => (
                  <option key={time} value={time} className="bg-dark-300">
                    {time}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Priority Level</label>
            <div className="flex gap-3">
              {priorities.map(priority => (
                <button
                  key={priority}
                  type="button"
                  onClick={() => setFormData({ ...formData, priority })}
                  className={`flex-1 py-3 rounded-xl font-medium transition-all ${
                    formData.priority === priority
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                      : 'bg-dark-300 text-gray-400 hover:bg-dark-400'
                  }`}
                >
                  {priority.charAt(0).toUpperCase() + priority.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-3">What values does this align with?</label>
            <div className="flex flex-wrap gap-2">
              {valueOptions.map(value => (
                <button
                  key={value}
                  type="button"
                  onClick={() => toggleValue(value)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    formData.values.includes(value)
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                      : 'bg-dark-300 text-gray-400 hover:bg-dark-400'
                  }`}
                >
                  {value}
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-xl font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all"
          >
            Generate Micro-Habits
          </button>
        </form>
      </div>

      <div className="bg-dark-200 rounded-2xl p-6">
        <h3 className="font-semibold mb-3">💡 Pro Tips</h3>
        <ul className="space-y-2 text-sm text-gray-400">
          <li>• Be specific about what you want to achieve</li>
          <li>• Choose a realistic timeline that motivates you</li>
          <li>• Select values that truly resonate with your aspirations</li>
          <li>• We'll break your goal into tiny, achievable daily habits</li>
        </ul>
      </div>
    </div>
  );
};

export default GoalDefinition;