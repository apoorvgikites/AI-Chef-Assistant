import React from 'react';
import MealCard from './MealCard';
import GroceryList from './GroceryList';
import BudgetCheck from './BudgetCheck';

// Problem it solves: Renders the structured JSON output from Gemini, displaying the meal plan, grocery list, substitutions, and budget feasibility in a clean, readable layout.

const ResultsView = ({ data, onReset }) => {
  if (!data) return null;

  const { mealPlan, groceryList, substitutions, budgetFeasibility } = data;

  return (
    <div className="w-full max-w-6xl mx-auto space-y-8 animate-fade-in-up">
      <div className="flex justify-between items-center bg-white/60 backdrop-blur-sm p-4 rounded-xl shadow-sm border border-white/20">
        <h2 className="text-2xl font-extrabold text-gray-800 tracking-tight">Your Custom Plan</h2>
        <button 
          onClick={onReset}
          className="text-sm font-bold text-emerald-600 bg-emerald-50 hover:bg-emerald-100 px-4 py-2 rounded-lg transition-colors border border-emerald-200 shadow-sm"
        >
          Create New Plan
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Meal Plan */}
        <div className="lg:col-span-2 space-y-6">
          <h3 className="text-xl font-bold text-gray-800 flex items-center">
            <span className="mr-2">🍽️</span> Breakfast, Lunch, and Dinner Meal Plan
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {mealPlan?.breakfast && <MealCard type="Breakfast" meal={mealPlan.breakfast} />}
            {mealPlan?.lunch && <MealCard type="Lunch" meal={mealPlan.lunch} />}
            {mealPlan?.dinner && (
              <div className="md:col-span-2">
                <MealCard type="Dinner" meal={mealPlan.dinner} />
              </div>
            )}
          </div>
          
          <div className="pt-4">
            <BudgetCheck budgetData={budgetFeasibility} />
          </div>
        </div>

        {/* Right Column: Grocery List & Substitutions */}
        <div className="lg:col-span-1">
          <GroceryList groceries={groceryList} substitutions={substitutions} />
        </div>

      </div>
    </div>
  );
};

export default ResultsView;
