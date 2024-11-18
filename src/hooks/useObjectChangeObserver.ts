import { useEffect, useRef } from 'react';

export const useObjectChangeObserver = <O extends { [key: string]: any }>(
  state: O,
  onChange: ({ prev, changedFieldName }: { prev: O; changedFieldName: keyof O }) => unknown,
) => {
  const prevRef = useRef<O>(state);

  useEffect(() => {
    const prev = prevRef.current;

    const changedFieldName = Object.keys(state).find(
      (key: keyof O) => JSON.stringify(state[key]) !== JSON.stringify(prev[key]),
    );

    if (changedFieldName) {
      onChange({ prev, changedFieldName });
    }

    prevRef.current = state;
  }, [state, onChange]);
};
