<script>
  import { createCounter } from './counterStore.js';

  const { count, increment, decrement, clear, isAtMin, isAtMax } =
    createCounter(0, { min: 0, max: 20 });
</script>

<div class="counter">
  <h1>Counter</h1>
  <p class="count">{$count}</p>
  <div class="buttons">
    <button onclick={decrement} disabled={$isAtMin}>-</button>
    <button onclick={clear}>Clear</button>
    <button onclick={increment} disabled={$isAtMax}>+</button>
  </div>
</div>

<style>
  .counter {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 24px;
    padding: 48px 32px;
    border-radius: 16px;
    background: var(--card-bg);
    box-shadow: 0 4px 24px rgba(0, 0, 0, 0.08);
    min-width: 280px;
  }

  .counter h1 {
    margin: 0;
    font-size: 28px;
    font-weight: 600;
    color: var(--text-heading);
  }

  .count {
    font-size: 72px;
    font-weight: 700;
    margin: 0;
    color: var(--text-heading);
    font-variant-numeric: tabular-nums;
    line-height: 1;
  }

  .buttons {
    display: flex;
    gap: 12px;
  }

  .buttons button {
    font-size: 18px;
    font-weight: 600;
    padding: 10px 24px;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    background: var(--btn-bg);
    color: var(--btn-text);
    transition:
      opacity 0.2s,
      transform 0.1s;
  }

  .buttons button:hover:not(:disabled) {
    opacity: 0.85;
    transform: translateY(-1px);
  }

  .buttons button:active:not(:disabled) {
    transform: translateY(0);
  }

  .buttons button:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
</style>
