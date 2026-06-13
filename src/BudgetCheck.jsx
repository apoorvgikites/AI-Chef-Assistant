import React from 'react';

// Problem it solves: Displays whether the generated plan fits within the user's specified budget and provides Gemini's reasoning.

const BudgetCheck = ({ budgetData }) => {
  if (!budgetData) return null;

  const { fitsBudget, estimatedCost, reasoning } = budgetData;

  const bgColor = fitsBudget ? 'bg-emerald-50 border-emerald-200' : 'bg-red-50 border-red-200';
  const icon = fitsBudget ? '✅' : '⚠️';
  const titleColor = fitsBudget ? 'text-emerald-800' : 'text-red-800';

  return (
    <div className={`${bgColor} border rounded-xl p-5 shadow-sm`}>
      <div className="flex items-center mb-3">
        <span className="text-2xl mr-2">{icon}</span>
        <h3 className={`text-lg font-bold ${titleColor}`}>
          Budget feasibility logic {fitsBudget ? '(Fits Budget)' : '(Over Budget)'}
        </h3>
      </div>
      
      <div className="mb-2">
        <span className="font-semibold text-gray-700">Estimated Cost: </span>
        <span className="text-gray-900 font-bold">{estimatedCost}</span>
      </div>
      
      <div className="mt-3">
        <h4 className="text-sm font-bold text-gray-600 uppercase tracking-wider mb-1">Reasoning</h4>
        <p className="text-sm text-gray-700">{reasoning}</p>
      </div>
    </div>
  );
};

export default BudgetCheck;
