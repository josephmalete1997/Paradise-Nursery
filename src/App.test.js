import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Paradise Nursery app', () => {
  render(<App />);
  const companyName = screen.getByText(/Paradise Nursery/i);
  expect(companyName).toBeInTheDocument();
});
