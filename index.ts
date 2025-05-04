import { i } from "immer-lite";
import { useSyncExternalStore } from "react";

export function x<T>(state: T): ((
  newStateOrFunction?: T | ((oldState: T) => T | void)
) => T) & {
  subscribe: (fn: () => void) => () => void;
  reset: () => void;
  getState: () => T;
  setState: (newState: T | ((oldState: T) => T)) => void;
  update: (updater: (currentState: T) => void) => void;
} {
  let subs: any[] = [];
  let actualState: T = state;
  recursiveDeepFreeze(actualState);
  const callSubs = () => {
    recursiveDeepFreeze(actualState);
    subs.forEach((fn) => fn());
  };
  const fn = (newStateOrFunction?: T | ((currentState: T) => T | void)) => {
    if (newStateOrFunction === undefined) return actualState;
    actualState =
      typeof newStateOrFunction === "function"
        ? fn.update(newStateOrFunction as (currentState: T) => void)
        : fn.setState(newStateOrFunction);
    return actualState;
  };
  fn.setState = (...args: any[]) => {
    const oldState = actualState;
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
  fn.update = (updater: (draft: T) => void) => {
    if (!i) throw new Error("immer-lite is not installed");
    return fn.setState(i(actualState, updater));
  };
  return fn;
}
export default x;
export function useX<T>(state: ReturnType<typeof x<T>>) {
  if (!useSyncExternalStore) throw new Error("react 18+ is required");
  const _state = useSyncExternalStore(state.subscribe, state.getState);
  return [_state, state.setState, state.update, state.reset] as const;
}
export function recursiveDeepFreeze(obj: any): any {
  Object.keys(obj).forEach((key: any) => {
    if (
      typeof obj[key] === "object" &&
      obj[key] !== null &&
      !Object.isFrozen(obj[key])
    ) {
      recursiveDeepFreeze(obj[key]);
    }
  });
  return Object.freeze(obj);
}
