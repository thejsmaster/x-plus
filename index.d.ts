declare function x<T>(state: T): ((newStateOrFunction?: T | ((oldState: T) => T)) => T) & {
    subscribe: (fn: any) => () => void;
    reset: () => void;
    getState: () => T;
};
export default x;
export declare const useX: (state: ReturnType<typeof x>) => unknown;
