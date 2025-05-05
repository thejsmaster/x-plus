export declare function x<T>(initialState: T): {
    (newStateOrFn?: T | ((s: T) => T | void)): T;
    setState(newState: T | ((s: T) => T), silent?: boolean): T;
    subscribe(fn: () => void): () => void;
    reset(): void;
    effect<S>(fn: (currentState: T) => S, depsFn?: (currentState: T) => any[]): {
        value: S;
        unsub: () => void;
    };
    memo: <S>(fn: (currentState: T) => S, depsFn?: (currentState: T) => any[]) => {
        value: S;
        unsub: () => void;
    };
    derive: <S>(fn: (currentState: T) => S, depsFn?: (currentState: T) => any[]) => {
        value: S;
        unsub: () => void;
    };
    getState(): T;
    update(updater: (draft: T) => void, silent?: boolean): T;
};
export default x;
export declare function effect(fn: () => void, stores: any[]): void;
export declare function useX<T>(store: ReturnType<typeof x<T>>, resetOnUnmount?: boolean): readonly [T, (newState: T | ((s: T) => T), silent?: boolean) => T, (updater: (draft: T) => void, silent?: boolean) => T, () => void];
export declare function df(obj: any): any;
export declare function setUp<T>(fn: () => () => T): {
    getState: () => T;
    subscribe: () => () => void;
    reset: () => void;
};
export declare const useSetup: (fn: () => () => any, resetOnUnmount?: boolean) => any;
