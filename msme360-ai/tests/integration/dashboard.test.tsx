// tests/integration/dashboard.test.tsx
import { render, screen } from '@testing-library/react';
import Dashboard from '../../components/dashboard/Dashboard';
import { server } from '../msw/server';
import { rest } from 'msw';

beforeAll(() => {
  server.use(
    rest.get('/api/dashboard', (req, res, ctx) => {
      return res(
        ctx.json({
          loans: [],
          summary: { total: 0, approved: 0 }
        })
      );
    })
  );
});

test('renders dashboard with summary', async () => {
  render(<Dashboard />);
  const heading = await screen.findByRole('heading', { name: /dashboard/i });
  expect(heading).toBeInTheDocument();
  const total = await screen.findByText(/total loans: 0/i);
  expect(total).toBeInTheDocument();
});
