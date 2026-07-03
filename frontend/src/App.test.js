import { render, screen } from '@testing-library/react';
import App from './App.js';

test('renders the recruiter dashboard', () => {
  render(<App />);

  expect(screen.getByText('Dashboard del Reclutador')).toBeInTheDocument();
});
