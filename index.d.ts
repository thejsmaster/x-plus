export declare function x<T>(state: T): ((newStateOrFunction?: T | ((oldState: T) => T | void)) => T) & {
    subscribe: (fn: () => void) => () => void;
    reset: () => void;
    getState: () => T;
    setState: (newState: T | ((oldState: T) => T)) => void;
    update: (updater: (currentState: T) => void) => void;
};
export default x;
export declare function useX<T>(state: ReturnType<typeof x<T>>): readonly [T, (newState: T | ((oldState: T) => T)) => void, (updater: (currentState: T) => void) => void, () => void];
export declare function recursiveDeepFreeze(obj: any): any;
