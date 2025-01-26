export declare function x<T>(state: T): ((newStateOrFunction?: T | ((oldState: T) => T)) => T) & {
    subscribe: (fn: any) => () => void;
    reset: () => void;
    getState: () => T;
};
export default x;
export declare function useX<T>(state: ReturnType<typeof x<T>>): T;
export declare function recursiveDeepFreeze<T>(obj: T): T;
