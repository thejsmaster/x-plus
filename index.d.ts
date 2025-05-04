export declare function x<T>(state: T): ((newStateOrFunction?: T | ((oldState: T) => T)) => T) & {
    subscribe: (fn: () => void) => () => void;
    reset: () => void;
    getState: () => T;
    setState: (newState: T | ((oldState: T) => T)) => void;
};
export default x;
export declare function useX<T>(state: ReturnType<typeof x<T>>): readonly [T, (newState: T | ((oldState: T) => T)) => void];
export declare function recursiveDeepFreeze<T>(obj: T): T;
