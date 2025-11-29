import { render, screen } from '@testing-library/react';
import App from '../App';

test('renders the homepage', () => {
  render(<App />);
  const linkElement = screen.getByText(/welcome to the rooftop/i);
  expect(linkElement).toBeInTheDocument();
});

test('renders the navigation links', () => {
  render(<App />);
  const menuLink = screen.getByText(/menu/i);
  const reservationsLink = screen.getByText(/reservations/i);
  const galleryLink = screen.getByText(/gallery/i);
  const eventsLink = screen.getByText(/events/i);
  const contactLink = screen.getByText(/contact/i);
  
  expect(menuLink).toBeInTheDocument();
  expect(reservationsLink).toBeInTheDocument();
  expect(galleryLink).toBeInTheDocument();
  expect(eventsLink).toBeInTheDocument();
  expect(contactLink).toBeInTheDocument();
});