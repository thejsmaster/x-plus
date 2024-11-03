export declare function x<T extends Record<string, any>>(state: T): {
    getState: () => T;
    subscribe: (fn: Function) => () => Function[];
};
export declare function useX<T extends Object>(store: {
    getState: () => T;
    subscribe: Function;
}): T;
