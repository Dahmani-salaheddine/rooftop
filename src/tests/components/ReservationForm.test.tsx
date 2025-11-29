import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import ReservationForm from '../../components/reservation/ReservationForm';

describe('ReservationForm', () => {
  test('renders ReservationForm component', () => {
    render(<ReservationForm />);
    const heading = screen.getByText(/make a reservation/i);
    expect(heading).toBeInTheDocument();
  });

  test('submits the form with correct data', () => {
    render(<ReservationForm />);
    
    fireEvent.change(screen.getByLabelText(/name/i), { target: { value: 'John Doe' } });
    fireEvent.change(screen.getByLabelText(/date/i), { target: { value: '2023-10-01' } });
    fireEvent.change(screen.getByLabelText(/time/i), { target: { value: '19:00' } });
    fireEvent.change(screen.getByLabelText(/guests/i), { target: { value: '4' } });
    
    fireEvent.click(screen.getByRole('button', { name: /reserve/i }));
    
    const confirmationMessage = screen.getByText(/reservation confirmed/i);
    expect(confirmationMessage).toBeInTheDocument();
  });

  test('shows error message on invalid submission', () => {
    render(<ReservationForm />);
    
    fireEvent.click(screen.getByRole('button', { name: /reserve/i }));
    
    const errorMessage = screen.getByText(/please fill out all fields/i);
    expect(errorMessage).toBeInTheDocument();
  });
});