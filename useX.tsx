import { useEffect, useState } from "react";

interface Change {
  path: string;
  from: "update";
  type: "add" | "update" | "delete";
  value: any;
  id: string;
}

export function create<T extends Record<string, any>>(state: T) {
  // non-method props in one object
  let actualState: T = {
    ...getAllNonMethodProps(state).reduce((a, b) => {
      //@ts-ignore
      a[b] = state[b];
      return a;
    }, {} as T),
  };

  const actualStateProxy = createStateProxy(actualState);

  getAllMethodProps(state).forEach((key) => {
    (actualState as any)[key] = (state as any)[key].bind(actualStateProxy);
  });
  let subscribers: ((changes: Change[]) => void)[] = [];
  let accumulatedChanges = new Map<string, Change>();
  let alreadyDestructuredPaths = new Set<string>();

  function generateId(): string {
    return Math.random().toString(36).substring(2, 9); // Generates a random string ID
  }

  function updateValue(obj: any, path: string, val: any): void {
    if (typeof obj !== "object" || obj === null) {
      return;
    }
    let pathAccumulated = "";
    const keys = path.split(".");
    let currentObj = obj;

    for (let i = 0; i < keys.length - 1; i++) {
      const key = keys[i];
      pathAccumulated =
        pathAccumulated.length > 0 ? pathAccumulated + "." + key : key;

      if (!alreadyDestructuredPaths.has(pathAccumulated)) {
        if (
          currentObj.hasOwnProperty(key) &&
          typeof currentObj[key] === "object"
        ) {
          // Handle deep cloning of objects and arrays
          if (Array.isArray(currentObj[key])) {
            currentObj[key] = [...currentObj[key]];
          } else {
            currentObj[key] = { ...currentObj[key] };
          }
          alreadyDestructuredPaths.add(pathAccumulated);
          currentObj = currentObj[key];
        } else {
          // If the key doesn't exist or is not an object, create an empty object
          currentObj[key] = {};
          currentObj = currentObj[key];
        }
      } else {
        currentObj = currentObj[key];
      }
    }
    currentObj[keys[keys.length - 1]] = val;
  }

  function addChangeToList(change: Change): void {
    accumulatedChanges.set(change.path, change);
  }

  function notifySubscribers(): void {
    const changes = Array.from(accumulatedChanges.values());
    subscribers.forEach((subscriber) => subscriber(changes));
    accumulatedChanges.clear();
    alreadyDestructuredPaths.clear();
  }

  function createStateProxy(obj: any, path = ""): any {
    return new Proxy(obj, {
      get(target: any, key: string) {
        const fullPath = path ? `${path}.${key}` : key;
        let obj = fullPath.split(".").reduce((a, b) => a[b], actualState);

        if (typeof obj === "object" && obj !== null && !Array.isArray(obj)) {
          return createStateProxy(target[key], fullPath);
        } else {
          return obj;
        }
      },
      set(target: any, key: string, value: any) {
        const fullPath = path ? `${path}.${key}` : key;
        const oldValue = target[key];
        actualState = { ...actualState };
        updateValue(actualState, fullPath, value);
        const change: Change = {
          path: fullPath,
          from: "update",
          type: oldValue === undefined ? "add" : "update",
          value,
          id: generateId(),
        };

        addChangeToList(change);
        notifySubscribers(); // Notify subscribers on each change
        return true;
      },
      deleteProperty(target: any, key: string) {
        const fullPath = path ? `${path}.${key}` : key;
        const oldValue = target[key];
        delete target[key];
        const change: Change = {
          path: fullPath,
          from: "update",
          type: "delete",
          value: oldValue,
          id: generateId(),
        };
        addChangeToList(change);
        notifySubscribers(); // Notify subscribers on delete
        return true;
      },
    });
  }

  return {
    getState: () => actualState,
    subscribe: (callback: (changes: Change[]) => void) => {
      subscribers.push(callback);
      return () => {
        subscribers = subscribers.filter((sub) => sub !== callback);
      };
    },
  };
}

function getAllNonMethodProps(obj: any): string[] {
  // Traverse prototype chain to get all non-method properties
  return getAllProps(obj).filter((key) => typeof obj[key] !== "function");
}

function getAllMethodProps(obj: any): string[] {
  // Traverse prototype chain to get all method properties
  return getAllProps(obj).filter((key) => typeof obj[key] === "function");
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

export function useX(store: any) {
  const [state, setState] = useState(store.getState());
  useEffect(() => {
    const unsubscribe = store.subscribe(() => {
      setState(store.getState());
    });
    return () => unsubscribe();
  }, [state]);
  return state;
}
