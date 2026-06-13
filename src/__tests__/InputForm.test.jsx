import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import InputForm from '../InputForm';

describe('InputForm Component', () => {
  it('prevents submission if budget is invalid', async () => {
    const mockSubmit = vi.fn();
    render(<InputForm onSubmit={mockSubmit} isLoading={false} />);
    
    const budgetInput = screen.getByPlaceholderText('E.g. 500');
    const submitBtn = screen.getByRole('button', { name: /Generate My Plan/i });
    
    // Set invalid budget
    fireEvent.change(budgetInput, { target: { name: 'budget', value: '-50' } });
    fireEvent.submit(budgetInput.closest('form'));
    
    expect(mockSubmit).not.toHaveBeenCalled();
    expect(await screen.findByText(/Please enter a valid budget in INR/i)).toBeInTheDocument();
  });

  it('submits successfully with valid data', () => {
    const mockSubmit = vi.fn();
    render(<InputForm onSubmit={mockSubmit} isLoading={false} />);
    
    const budgetInput = screen.getByPlaceholderText('E.g. 500');
    const peopleInput = screen.getByPlaceholderText('E.g. 2');
    
    fireEvent.change(budgetInput, { target: { name: 'budget', value: '1000' } });
    fireEvent.change(peopleInput, { target: { name: 'people', value: '4' } });
    fireEvent.submit(budgetInput.closest('form'));
    
    expect(mockSubmit).toHaveBeenCalledTimes(1);
    expect(screen.queryByText(/Please enter a valid/i)).not.toBeInTheDocument();
  });
});
