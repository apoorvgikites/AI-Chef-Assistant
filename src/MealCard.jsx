import React from 'react';

// Problem it solves: Displays individual meals (Breakfast, Lunch, Dinner) cleanly within the results view.

const MealCard = ({ type, meal }) => {
  if (!meal) return null;

  // Determine icon/color based on meal type
  const styling = {
    breakfast: { icon: '🌅', color: 'from-amber-100 to-orange-100', text: 'text-orange-800', border: 'border-orange-200' },
    lunch: { icon: '☀️', color: 'from-sky-100 to-blue-100', text: 'text-blue-800', border: 'border-blue-200' },
    dinner: { icon: '🌙', color: 'from-indigo-100 to-purple-100', text: 'text-purple-800', border: 'border-purple-200' },
  };

  const currentStyle = styling[type.toLowerCase()] || styling.lunch;

  return (
    <div className={`bg-gradient-to-br ${currentStyle.color} ${currentStyle.border} border rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow duration-300`}>
      <div className="flex items-center mb-3 border-b pb-2 border-black/10">
        <span className="text-2xl mr-2">{currentStyle.icon}</span>
        <h3 className={`text-lg font-bold capitalize ${currentStyle.text}`}>{type}</h3>
      </div>
      <h4 className="font-semibold text-gray-900 mb-1">{meal.name}</h4>
      <p className="text-sm text-gray-700 mb-4">{meal.description}</p>
      
      <div>
        <h5 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Key Ingredients</h5>
        <ul className="flex flex-wrap gap-2">
          {meal.ingredients?.map((ing, idx) => (
            <li key={idx} className="bg-white/60 text-gray-800 text-xs px-2.5 py-1 rounded-full shadow-sm">
              {ing}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default MealCard;
