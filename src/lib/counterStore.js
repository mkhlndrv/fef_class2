import { writable, derived } from 'svelte/store';

export function createCounter(
  initialValue = 0,
  { min = 0, max = Infinity } = {},
) {
  const count = writable(initialValue);

  const isAtMin = derived(count, ($count) => $count <= min);
  const isAtMax = derived(count, ($count) => $count >= max);

  const increment = () => {
    count.update((n) => (n < max ? n + 1 : n));
  };

  const decrement = () => {
    count.update((n) => (n > min ? n - 1 : n));
  };

  const clear = () => {
    count.set(initialValue);
  };

  return { count, increment, decrement, clear, isAtMin, isAtMax };
}
