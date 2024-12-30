import { useSyncExternalStore } from "react";

export function x<T>(state: T): ((
  newStateOrFunction?: T | ((oldState: T) => T)
) => T) & {
  subscribe: (fn: any) => () => void;
  reset: () => void;
  getState: () => T;
} {
  let subs: any[] = [];
  let actualState: T = state;
  const callSubs = () => {
    subs.forEach((fn) => fn());
  };
  const fn = (...args: any[]) => {
    const oldState = actualState;
    if (args.length === 0) return actualState;
    actualState =
      typeof args[0] === "function" ? args[0](actualState) : args[0];

    if (oldState !== actualState) callSubs();
    return actualState;
  };
  fn.subscribe = (fn: () => void) => {
    subs.push(fn);
    return () => {
      subs = subs.filter((sub) => sub !== fn);
    };
  };
  fn.reset = () => {
    actualState = state;
    callSubs();
  };
  fn.getState = () => actualState;
  fn.setState = fn;
  return fn;
}
export default x;
export function useX<T>(state: ReturnType<typeof x<T>>) {
  return useSyncExternalStore(state.subscribe, state.getState);
};
