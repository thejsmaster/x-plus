import { i } from "immer-lite";
import { useEffect, useSyncExternalStore } from "react";

export function x<T>(initialState: T) {
  let subs: Set<Function> = new Set();
  let state: T = initialState;
  df(state);

  const notify = () => {
    df(state);
    subs.forEach((fn) => fn());
  };

  const store = (newStateOrFn?: T | ((s: T) => T | void)) => {
    if (newStateOrFn === undefined) return store.getState();
    state =
      typeof newStateOrFn === "function"
        ? store.update(newStateOrFn as (s: T) => void)
        : store.setState(newStateOrFn);
    return state;
  };

  store.q = qFromGetter(store, "", store);

  store.setState = (newState: T | ((s: T) => T), silent = false) => {
    const oldState = state;
    state =
      typeof newState === "function" ? (newState as Function)(state) : newState;
    if (oldState !== state && !silent) notify();
    return state;
  };

  store.subscribe = (fn: () => void) => {
    subs.add(fn);
    return () => {
      subs.delete(fn);
    };
  };

  store.reset = () => {
    state = initialState;
    notify();
  };

  store.effect = <S>(
    fn: (currentState: T) => S,
    depsFn?: (currentState: T) => any[]
  ) => {
    let oldDeps = depsFn ? depsFn(state) : [];
    let isPaused = false;
    let result: {
      value: S;
      unsub: () => void;
      pause: () => void;
      resume: () => void;
    } = {
      value: fn(store()),
      unsub: () => {},
      pause: () => {
        isPaused = true;
      },
      resume: () => {
        isPaused = false;
      },
    };
    result.unsub = store.subscribe(() => {
      if (isPaused) return;
      const newDeps = depsFn ? depsFn(store()) : [];
      if (
        oldDeps.some((dep, index) => dep !== newDeps[index]) ||
        !depsFn ||
        newDeps.length !== oldDeps.length
      ) {
        result.value = fn(store());
        oldDeps = newDeps;
      }
    });
    return result;
  };
  store.memo = store.effect;
  store.derive = store.effect;

  store.getState = () => {
    return state;
  };

  store.update = (updater: (draft: T) => void, silent = false) => {
    if (!i) throw new Error("immer-lite is not installed");
    return store.setState(i(state, updater), silent);
  };
  return store;
}

export default x;

export function useX<T>(
  store: ReturnType<typeof x<T>>,
  resetOnUnmount = false
) {
  if (!useSyncExternalStore) throw new Error("react 18+ is required");
  useEffect(() => (resetOnUnmount ? store.reset : undefined), []);

  return [
    useSyncExternalStore(store.subscribe, store.getState),
    store.setState,
    store.update,
    store.reset,
  ] as const;
}
export function df(obj: any): any {
  Object.keys(obj).forEach((key) => {
    if (
      typeof obj[key] === "object" &&
      obj[key] !== null &&
      !Object.isFrozen(obj[key])
    ) {
      df(obj[key]);
    }
  });
  return Object.freeze(obj);
}
