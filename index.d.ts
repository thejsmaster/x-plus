export declare function x<T>(initialState: T): {
    (newStateOrFn?: T | ((s: T) => T | void)): T;
    setState(newState: T | ((s: T) => T)): T;
    subscribe(fn: () => void): () => void;
    reset(): void;
    getState(): T;
    update(updater: (draft: T) => void): T;
};
export default x;
export declare function useX<T>(store: ReturnType<typeof x<T>>, resetOnUnmount?: boolean): readonly [T, (newState: T | ((s: T) => T)) => T, (updater: (draft: T) => void) => T, () => void];
export declare function df(obj: any): any;
