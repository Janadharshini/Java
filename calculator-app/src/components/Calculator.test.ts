import { createCalculator } from './Calculator'

test('creates calculator element with display and buttons', () => {
  const el = createCalculator()
  expect(el.querySelector('.display')).not.toBeNull()
  expect(el.querySelectorAll('.btn').length).toBeGreaterThan(0)
})
