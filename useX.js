"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.useX = exports.create = void 0;
const react_1 = require("react");
function create(state) {
    // non-method props in one object
    let actualState = {
        ...getAllNonMethodProps(state).reduce((a, b) => {
            //@ts-ignore
            a[b] = state[b];
            return a;
        }, {}),
    };
    const actualStateProxy = createStateProxy(actualState);
    getAllMethodProps(state).forEach((key) => {
        actualState[key] = state[key].bind(actualStateProxy);
    });
    let subscribers = [];
    let accumulatedChanges = new Map();
    let alreadyDestructuredPaths = new Set();
    function generateId() {
        return Math.random().toString(36).substring(2, 9); // Generates a random string ID
    }
    function updateValue(obj, path, val) {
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
                if (currentObj.hasOwnProperty(key) &&
                    typeof currentObj[key] === "object") {
                    // Handle deep cloning of objects and arrays
                    if (Array.isArray(currentObj[key])) {
                        currentObj[key] = [...currentObj[key]];
                    }
                    else {
                        currentObj[key] = { ...currentObj[key] };
                    }
                    alreadyDestructuredPaths.add(pathAccumulated);
                    currentObj = currentObj[key];
                }
                else {
                    // If the key doesn't exist or is not an object, create an empty object
                    currentObj[key] = {};
                    currentObj = currentObj[key];
                }
            }
            else {
                currentObj = currentObj[key];
            }
        }
        currentObj[keys[keys.length - 1]] = val;
    }
    function addChangeToList(change) {
        accumulatedChanges.set(change.path, change);
    }
    function notifySubscribers() {
        const changes = Array.from(accumulatedChanges.values());
        subscribers.forEach((subscriber) => subscriber(changes));
        accumulatedChanges.clear();
        alreadyDestructuredPaths.clear();
    }
    function createStateProxy(obj, path = "") {
        return new Proxy(obj, {
            get(target, key) {
                const fullPath = path ? `${path}.${key}` : key;
                let obj = fullPath.split(".").reduce((a, b) => a[b], actualState);
                if (typeof obj === "object" && obj !== null && !Array.isArray(obj)) {
                    return createStateProxy(target[key], fullPath);
                }
                else {
                    return obj;
                }
            },
            set(target, key, value) {
                const fullPath = path ? `${path}.${key}` : key;
                const oldValue = target[key];
                actualState = { ...actualState };
                updateValue(actualState, fullPath, value);
                const change = {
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
            deleteProperty(target, key) {
                const fullPath = path ? `${path}.${key}` : key;
                const oldValue = target[key];
                delete target[key];
                const change = {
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
        subscribe: (callback) => {
            subscribers.push(callback);
            return () => {
                subscribers = subscribers.filter((sub) => sub !== callback);
            };
        },
    };
}
exports.create = create;
function getAllNonMethodProps(obj) {
    // Traverse prototype chain to get all non-method properties
    return getAllProps(obj).filter((key) => typeof obj[key] !== "function");
}
function getAllMethodProps(obj) {
    // Traverse prototype chain to get all method properties
    return getAllProps(obj).filter((key) => typeof obj[key] === "function");
}
function getAllProps(instance) {
    var _a, _b;
    const props = Object.keys(instance);
    let currentPrototype = Object.getPrototypeOf(instance);
    while (currentPrototype !== null && currentPrototype !== Object.prototype) {
        props.push(...Object.getOwnPropertyNames(currentPrototype));
        currentPrototype = Object.getPrototypeOf(currentPrototype);
    }
    const unique = [...(((_b = (_a = new Set(props)) === null || _a === void 0 ? void 0 : _a.values) === null || _b === void 0 ? void 0 : _b.call(_a)) || [])].filter((item) => item !== "constructor");
    return unique;
}
function useX(store) {
    const [state, setState] = (0, react_1.useState)(store.getState());
    (0, react_1.useEffect)(() => {
        const unsubscribe = store.subscribe(() => {
            setState(store.getState());
        });
        return () => unsubscribe();
    }, [state]);
    return state;
}
exports.useX = useX;
//# sourceMappingURL=useX.js.map