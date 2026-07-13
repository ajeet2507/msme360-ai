// tests/integration/assessment-history.test.tsx
import { render, screen } from '@testing-library/react';
import AssessmentHistory from '../../components/history/AssessmentHistory';
import { server } from '../msw/server';
import { rest } from 'msw';

beforeAll(() => {
  server.use(
    rest.get('/api/assessment-history', (req, res, ctx) => {
      return res(
        ctx.json({ history: [] })
      );
    })
  );
});

test('renders assessment history with no entries', async () => {
  render(<AssessmentHistory />);
  const heading = await screen.findByRole('heading', { name: /assessment history/i });
  expect(heading).toBeInTheDocument();
  const emptyMsg = await screen.findByText(/no history found/i);
  expect(emptyMsg).toBeInTheDocument();
});
