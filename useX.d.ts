interface Change {
    path: string;
    from: "update";
    type: "add" | "update" | "delete";
    value: any;
    id: string;
}
export declare function create<T extends Record<string, any>>(state: T): {
    getState: () => T;
    subscribe: (callback: (changes: Change[]) => void) => () => void;
};
export declare function useX(store: any): any;
export {};
//# sourceMappingURL=useX.d.ts.map