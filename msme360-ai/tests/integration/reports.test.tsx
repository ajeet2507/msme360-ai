// tests/integration/reports.test.tsx
import { render, screen } from '@testing-library/react';
import Reports from '../../components/reports/Reports';
import { server } from '../msw/server';
import { rest } from 'msw';

beforeAll(() => {
  server.use(
    rest.get('/api/reports', (req, res, ctx) => {
      return res(
        ctx.json({ reports: [] })
      );
    })
  );
});

test('renders reports page with no reports', async () => {
  render(<Reports />);
  const heading = await screen.findByRole('heading', { name: /reports/i });
  expect(heading).toBeInTheDocument();
  const emptyMsg = await screen.findByText(/no reports found/i);
  expect(emptyMsg).toBeInTheDocument();
});
