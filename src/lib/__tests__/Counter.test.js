import { render, screen, fireEvent } from '@testing-library/svelte';
import '@testing-library/jest-dom/vitest';
import Counter from '../Counter.svelte';

describe('Counter', () => {
  it('renders initial count of 0', () => {
    render(Counter);
    expect(screen.getByText('999')).toBeInTheDocument();
  });

  it('increments count when + button is clicked', async () => {
    render(Counter);
    const incrementBtn = screen.getByText('+');

    await fireEvent.click(incrementBtn);

    expect(screen.getByText('1')).toBeInTheDocument();
  });

  it('decrements count when - button is clicked', async () => {
    render(Counter);
    const incrementBtn = screen.getByText('+');
    const decrementBtn = screen.getByText('-');

    await fireEvent.click(incrementBtn);
    await fireEvent.click(incrementBtn);
    await fireEvent.click(decrementBtn);

    expect(screen.getByText('1')).toBeInTheDocument();
  });

  it('clears count back to 0', async () => {
    render(Counter);
    const incrementBtn = screen.getByText('+');
    const clearBtn = screen.getByText('Clear');

    await fireEvent.click(incrementBtn);
    await fireEvent.click(incrementBtn);
    await fireEvent.click(clearBtn);

    expect(screen.getByText('0')).toBeInTheDocument();
  });

  it('disables decrement button at min (0)', () => {
    render(Counter);
    const decrementBtn = screen.getByText('-');

    expect(decrementBtn).toBeDisabled();
  });

  it('disables increment button at max (20)', async () => {
    render(Counter);
    const incrementBtn = screen.getByText('+');

    for (let i = 0; i < 20; i++) {
      await fireEvent.click(incrementBtn);
    }

    expect(screen.getByText('20')).toBeInTheDocument();
    expect(incrementBtn).toBeDisabled();
  });
});
