// tests/integration/ai-coach.test.tsx
import { render, screen } from '@testing-library/react';
import AICoach from '../../components/ai/AICoach';
import { server } from '../msw/server';
import { rest } from 'msw';

beforeAll(() => {
  server.use(
    rest.post('/api/ai-coach', (req, res, ctx) => {
      return res(
        ctx.json({ suggestion: 'Consider a lower interest rate.' })
      );
    })
  );
});

test('displays AI coach suggestion', async () => {
  render(<AICoach />);
  const button = screen.getByRole('button', { name: /get suggestion/i });
  button.click();
  const suggestion = await screen.findByText(/consider a lower interest rate/i);
  expect(suggestion).toBeInTheDocument();
});
