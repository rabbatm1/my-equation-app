import { render, screen } from '@testing-library/react';
import App from './App';

test('renders dashboard greeting', () => {
  render(<App />);
  const greetingElement = screen.getByText(/Malek/i);
  expect(greetingElement).toBeInTheDocument();
});
