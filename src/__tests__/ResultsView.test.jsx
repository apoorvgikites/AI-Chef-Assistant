import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import ResultsView from '../ResultsView';

describe('ResultsView Component', () => {
  it('renders all 4 outputs successfully when API returns data', () => {
    const mockData = {
      mealPlan: {
        breakfast: { name: 'Toast', description: 'Simple toast', ingredients: ['Bread'] },
        lunch: { name: 'Salad', description: 'Green salad', ingredients: ['Lettuce'] },
        dinner: { name: 'Soup', description: 'Hot soup', ingredients: ['Tomato'] }
      },
      groceryList: [{ item: 'Bread', quantity: '1 loaf' }],
      substitutions: [{ original: 'Butter', substitute: 'Olive Oil', reason: 'Vegan' }],
      budgetFeasibility: { fitsBudget: true, estimatedCost: '100', reasoning: 'Cheap' }
    };

    render(<ResultsView data={mockData} onReset={vi.fn()} />);

    // 1. Meal plan
    expect(screen.getByText(/Breakfast, Lunch, and Dinner Meal Plan/i)).toBeInTheDocument();
    expect(screen.getByText('Toast')).toBeInTheDocument();
    
    // 2. Grocery list
    expect(screen.getByText(/Grocery list/i)).toBeInTheDocument();
    expect(screen.getAllByText('Bread')[0]).toBeInTheDocument();

    // 3. Substitutions
    expect(screen.getByText(/Ingredient substitutions/i)).toBeInTheDocument();
    expect(screen.getByText('Olive Oil')).toBeInTheDocument();

    // 4. Budget feasibility
    expect(screen.getByText(/Budget feasibility logic/i)).toBeInTheDocument();
  });
});
