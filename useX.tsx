import { useEffect, useState } from "react";

export function x<T extends Record<string, any>>(state: T) {
  let actualState = { ...state };
  const getState = () => actualState;
  const subs: Function[] = [];
  const subscribe = (fn: Function) => {
    subs.push(fn);
    return () => subs.filter((s) => s !== fn);
  };

  getAllProps(state).forEach((key) => {
    if (typeof state[key] === "function") {
      const temp = state[key];
      //@ts-ignore
      actualState[key] = (...props) => {
        const oldState = actualState;
        actualState = { ...actualState };
        const returnVal = temp.call(getState(), ...props);
        if (areRefsChanged()) {
          oldRefs = { ...getState() };
          subs.forEach((s) => s());
        } else {
          actualState = oldState;
        }
        return returnVal;
      };
    } else {
      //@ts-ignore
      actualState[key] = state[key];
    }
  });
  let oldRefs = { ...getState() };
  function areRefsChanged() {
    // Start of Selection
    for (const key of Object.keys(oldRefs)) {
      if (oldRefs[key] !== actualState[key]) {
        return true;
      }
    }
    return false;
  }
  return { getState, subscribe };
}

function getAllProps(instance: any): string[] {
  const props = Object.keys(instance);
  let currentPrototype = Object.getPrototypeOf(instance);
  while (currentPrototype !== null && currentPrototype !== Object.prototype) {
    props.push(...Object.getOwnPropertyNames(currentPrototype));
    currentPrototype = Object.getPrototypeOf(currentPrototype);
  }
  const unique = [...(new Set(props)?.values?.() || [])].filter(
    (item) => item !== "constructor"
  );
  return unique;
}

export function useX<T extends Object>(store: {
  getState: () => T;
  subscribe: Function;
}) {
  const [state, setState] = useState(store.getState());
  useEffect(() => {
    const unsubscribe = store.subscribe(() => {
      setState(store.getState());
    });
    return () => unsubscribe();
  }, [state]);
  return state;
}
