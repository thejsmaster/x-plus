"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.x = x;
exports.useX = useX;
exports.df = df;
exports.effect = effect;
var immer_lite_1 = require("immer-lite");
var react_1 = require("react");
function x(initialState) {
    var subs = new Set();
    var state = initialState;
    df(state);
    var notify = function () {
        df(state);
        subs.forEach(function (fn) { return fn(); });
    };
    var store = function (newStateOrFn) {
        if (newStateOrFn === undefined)
            return store.getState();
        state =
            typeof newStateOrFn === "function"
                ? store.update(newStateOrFn)
                : store.setState(newStateOrFn);
        return state;
    };
    store.setState = function (newState, silent) {
        if (silent === void 0) { silent = false; }
        var oldState = state;
        state =
            typeof newState === "function" ? newState(state) : newState;
        if (oldState !== state && !silent)
            notify();
        return state;
    };
    store.subscribe = function (fn) {
        subs.add(fn);
        return function () {
            subs.delete(fn);
        };
    };
    store.reset = function () {
        state = initialState;
        notify();
    };
    store.effect = function (fn, depsFn) {
        var oldDeps = depsFn ? depsFn(state) : [];
        var result = {
            value: fn(store()),
            unsub: function () { },
        };
        result.unsub = store.subscribe(function () {
            var newDeps = depsFn ? depsFn(store()) : [];
            if (oldDeps.some(function (dep, index) { return dep !== newDeps[index]; }) || !depsFn) {
                result.value = fn(store());
                oldDeps = newDeps;
            }
        });
        if (listenToStoreAccess) {
            storesCreatedOrUsedOrCreated.add(store);
        }
        return result;
    };
    store.memo = store.effect;
    store.derive = store.effect;
    store.getState = function () {
        return state;
    };
    store.update = function (updater, silent) {
        if (silent === void 0) { silent = false; }
        if (!immer_lite_1.i)
            throw new Error("immer-lite is not installed");
        return store.setState((0, immer_lite_1.i)(state, updater), silent);
    };
    return store;
}
exports.default = x;
function useX(store, resetOnUnmount) {
    if (resetOnUnmount === void 0) { resetOnUnmount = false; }
    if (!react_1.useSyncExternalStore)
        throw new Error("react 18+ is required");
    (0, react_1.useEffect)(function () { return (resetOnUnmount ? store.reset : undefined); }, []);
    return [
        (0, react_1.useSyncExternalStore)(store.subscribe, store.getState),
        store.setState,
        store.update,
        store.reset,
    ];
}
function df(obj) {
    Object.keys(obj).forEach(function (key) {
        if (typeof obj[key] === "object" &&
            obj[key] !== null &&
            !Object.isFrozen(obj[key])) {
            df(obj[key]);
        }
    });
    return Object.freeze(obj);
}
function effect(fn, stores) {
    stores.forEach(function (store) {
        if (typeof store.subscribe === "function") {
            store.subscribe(function () {
                fn();
            });
        }
    });
    fn();
}
