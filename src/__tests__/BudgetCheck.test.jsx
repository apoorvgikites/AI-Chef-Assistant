import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import BudgetCheck from '../BudgetCheck';

describe('BudgetCheck Component', () => {
  it('renders Fits Budget correctly when true', () => {
    const mockData = {
      fitsBudget: true,
      estimatedCost: '450 INR',
      reasoning: 'Meals use inexpensive ingredients.'
    };
    
    render(<BudgetCheck budgetData={mockData} />);
    
    expect(screen.getByText(/Budget feasibility logic \(Fits Budget\)/i)).toBeInTheDocument();
    expect(screen.getByText('450 INR')).toBeInTheDocument();
  });

  it('renders Over Budget correctly when false', () => {
    const mockData = {
      fitsBudget: false,
      estimatedCost: '1200 INR',
      reasoning: 'Exceeds budget due to exotic items.'
    };
    
    render(<BudgetCheck budgetData={mockData} />);
    
    expect(screen.getByText(/Budget feasibility logic \(Over Budget\)/i)).toBeInTheDocument();
    expect(screen.getByText('1200 INR')).toBeInTheDocument();
  });
});
