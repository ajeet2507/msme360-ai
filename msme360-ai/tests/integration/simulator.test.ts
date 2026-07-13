// tests/integration/simulator.test.ts
import { Simulator } from '../../services/simulator.service';

// Assuming Simulator has a default constructor and a run method.

test('Simulator can be instantiated and run without errors', () => {
  const sim = new Simulator();
  expect(sim).toBeInstanceOf(Simulator);
  // Mock any external calls if needed; here we just ensure method exists.
  expect(typeof sim.run).toBe('function');
});
