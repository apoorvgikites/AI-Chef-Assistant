import React, { useState } from 'react';

// Problem it solves: Collects user inputs (Dietary preference, Number of people, Budget in INR, Day type) and validates them before API execution.

const InputForm = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState({
    diet: 'Vegetarian',
    people: 1,
    budget: '',
    dayType: 'Busy Weekday'
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError(''); // clear error on change
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validation
    const budgetNum = Number(formData.budget);
    const peopleNum = Number(formData.people);

    if (!formData.budget || isNaN(budgetNum) || budgetNum <= 0) {
      setError('Please enter a valid budget in INR (greater than 0).');
      return;
    }
    if (!formData.people || isNaN(peopleNum) || peopleNum <= 0) {
      setError('Please enter a valid number of people (greater than 0).');
      return;
    }

    onSubmit(formData);
  };

  return (
    <div className="bg-white/80 backdrop-blur-md shadow-xl rounded-2xl p-6 md:p-8 border border-white/20 w-full max-w-lg mx-auto transform transition-all hover:scale-[1.01] duration-300">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Plan Your Meals</h2>
      
      {error && (
        <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg text-sm font-medium">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1" htmlFor="diet">
            Dietary Preference
          </label>
          <select 
            id="diet"
            name="diet"
            value={formData.diet}
            onChange={handleChange}
            className="w-full bg-gray-50 border border-gray-200 text-gray-800 text-sm rounded-lg focus:ring-emerald-500 focus:border-emerald-500 block p-3 transition-colors"
          >
            <option value="Vegetarian">Vegetarian</option>
            <option value="Vegan">Vegan</option>
            <option value="Non-Vegetarian">Non-Vegetarian</option>
            <option value="Pescatarian">Pescatarian</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1" htmlFor="people">
            Number of People
          </label>
          <input 
            type="number" 
            id="people"
            name="people"
            min="1"
            value={formData.people}
            onChange={handleChange}
            className="w-full bg-gray-50 border border-gray-200 text-gray-800 text-sm rounded-lg focus:ring-emerald-500 focus:border-emerald-500 block p-3 transition-colors"
            placeholder="E.g. 2"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1" htmlFor="budget">
            Budget (INR)
          </label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500 font-medium">₹</span>
            <input 
              type="number" 
              id="budget"
              name="budget"
              min="1"
              value={formData.budget}
              onChange={handleChange}
              className="w-full bg-gray-50 border border-gray-200 text-gray-800 text-sm rounded-lg focus:ring-emerald-500 focus:border-emerald-500 block p-3 pl-8 transition-colors"
              placeholder="E.g. 500"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1" htmlFor="dayType">
            Type of Day
          </label>
          <select 
            id="dayType"
            name="dayType"
            value={formData.dayType}
            onChange={handleChange}
            className="w-full bg-gray-50 border border-gray-200 text-gray-800 text-sm rounded-lg focus:ring-emerald-500 focus:border-emerald-500 block p-3 transition-colors"
          >
            <option value="Busy Weekday">Busy Weekday (Quick & Easy)</option>
            <option value="Relaxed Weekend">Relaxed Weekend (Elaborate)</option>
            <option value="Workout Day">Workout Day (High Protein)</option>
          </select>
        </div>

        <button 
          type="submit" 
          disabled={isLoading}
          className="w-full text-white bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 focus:ring-4 focus:outline-none focus:ring-emerald-300 font-bold rounded-lg text-lg px-5 py-3.5 text-center shadow-lg shadow-emerald-500/30 transform transition-transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
        >
          {isLoading ? (
            <span className="flex items-center justify-center">
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Generating Magic...
            </span>
          ) : (
            "Generate My Plan"
          )}
        </button>
      </form>
    </div>
  );
};

export default InputForm;
