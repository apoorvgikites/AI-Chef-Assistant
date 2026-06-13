import React from 'react';

// Problem it solves: Renders the shopping list and suggested substitutions.

const GroceryList = ({ groceries, substitutions }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <div className="flex items-center mb-4">
        <span className="text-2xl mr-2">🛒</span>
        <h3 className="text-xl font-bold text-gray-800">Grocery list</h3>
      </div>
      
      <div className="mb-6">
        {(!groceries || groceries.length === 0) ? (
          <p className="text-gray-500 italic">No groceries needed today!</p>
        ) : (
          <ul className="space-y-2">
            {groceries.map((item, idx) => (
              <li key={idx} className="flex items-start">
                <span className="text-emerald-500 mr-2 mt-0.5">•</span>
                <div>
                  <span className="font-semibold text-gray-800">{item.item}</span>
                  {item.quantity && <span className="text-gray-500 text-sm ml-2">({item.quantity})</span>}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {substitutions && substitutions.length > 0 && (
        <div className="mt-6 pt-4 border-t border-gray-100">
          <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">🔄 Ingredient substitutions</h4>
          <div className="space-y-3">
            {substitutions.map((sub, idx) => (
              <div key={idx} className="bg-gray-50 p-3 rounded-lg text-sm border border-gray-100">
                <div className="flex justify-between items-center mb-1">
                  <span className="font-medium text-red-500 line-through">{sub.original}</span>
                  <span className="text-gray-400">➔</span>
                  <span className="font-bold text-emerald-600">{sub.substitute}</span>
                </div>
                <p className="text-gray-600 text-xs italic">{sub.reason}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default GroceryList;
