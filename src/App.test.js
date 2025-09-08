import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

test('renders portfolio app', async () => {
  jest.useFakeTimers();
  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>
  );
  jest.advanceTimersByTime(1200);
  const elements = await screen.findAllByText(/Sivananthan Shameenthan/i);
  expect(elements.length).toBeGreaterThan(0);
  jest.useRealTimers();
});
