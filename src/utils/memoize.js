export function createMemoizedSelector(inputSelectors, compute) {
  let lastInputs = null;
  let lastResult;

  return (state) => {
    const inputs = inputSelectors.map((select) => select(state));
    const unchanged = lastInputs && inputs.every((value, i) => value === lastInputs[i]);
    if (unchanged) return lastResult;
    lastInputs = inputs;
    lastResult = compute(...inputs);
    return lastResult;
  };
}
