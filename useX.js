"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    Object.defineProperty(o, k2, { enumerable: true, get: function() { return m[k]; } });
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deepClone = exports.hasScrollReachedTheEnd = exports.usePagination = exports.xEvents = exports.useQ = exports.getParentXForm = exports.useXForm = exports.hasNonEmptyValue = exports.useXAsync = exports.useXFetch = exports.xFetch = exports.XFetchConfig = exports.ValueRenderer = exports.UseXDevTools = exports.Treeview = exports.XPlusWrapper = exports.SwitchY = exports.Switch = exports.StateView = exports.LabelRenderer = exports.ErrorBoundary = exports.ErrorComponent = exports.Collapsable = exports.setStateX = exports.buildActions = exports.useX = exports.useXOnAction = exports.findDiff = exports.getCallStack = exports.getListenerCount = exports.useXChannel = exports.dispatch = exports.postMessage = exports.getParentX = exports.getX = exports.getParentState = exports.xConfig = exports.yRefs = exports.xRefs = void 0;
const react_1 = __importStar(require("react"));
require("./App.css");
exports.xRefs = {};
exports.yRefs = {};
exports.xConfig = {
    enableDebugging: false,
    enableConsoleLogging: false,
    autoDestructureState: false,
};
const listeners = {
    onStateChange: null,
};
function getParentState(CL, Selectors) {
    //
    let label = CL.name;
    const item = exports.xRefs[label];
    if (!item) {
        throw Error("Error Occured in getParentState. The requested state is not created by any of the parent components.");
    }
    return {
        ...item.state,
        ...item.actions,
        set: item.dispatch,
        setItem: item.setItem,
        dispatch: item.dispatch,
        selectors: item.selectors,
        triggerEvent: item.triggerEvent,
        xlog: item.log,
    };
}
exports.getParentState = getParentState;
exports.getX = getParentState;
exports.getParentX = getParentState;
const channels = {};
const postMessage = (channelName, ...props) => {
    const channelCallbacks = channels[channelName] || [];
    channelCallbacks.forEach((cb) => {
        cb(...props);
    });
};
exports.postMessage = postMessage;
const dispatch = (label, fn, ...props) => {
    var _a, _b;
    (_b = (_a = exports.xRefs[label]) === null || _a === void 0 ? void 0 : _a.dispatch) === null || _b === void 0 ? void 0 : _b.call(_a, fn, ...props);
};
exports.dispatch = dispatch;
const useXChannel = (channelName, callback) => {
    if (!channels[channelName]) {
        channels[channelName] = [];
    }
    const post = (...props) => {
        const channelCallbacks = channels[channelName] || [];
        channelCallbacks.forEach((cb) => {
            cb !== callback && cb(...props);
        });
    };
    (0, react_1.useEffect)(() => {
        if (callback) {
            channels[channelName].push(callback);
        }
        return () => {
            if (callback) {
                const index = channels[channelName].indexOf(callback);
                if (index !== -1) {
                    channels[channelName].splice(index, 1);
                }
            }
        };
    }, [channelName, callback]);
    return post;
};
exports.useXChannel = useXChannel;
const getListenerCount = (ChannelName) => {
    var _a;
    return ((_a = channels[ChannelName]) === null || _a === void 0 ? void 0 : _a.length) || 0;
};
exports.getListenerCount = getListenerCount;
function getCallStack(splitIndex = 4) {
    var _a, _b, _c, _d, _e, _f, _g, _h;
    const stack = new Error().stack;
    const stackLines = ((_b = (_a = stack === null || stack === void 0 ? void 0 : stack.split("\n")[splitIndex]) === null || _a === void 0 ? void 0 : _a.trim()) === null || _b === void 0 ? void 0 : _b.split("(")) || [];
    const functionName = (stackLines === null || stackLines === void 0 ? void 0 : stackLines.length) > 1
        ? (_c = stackLines === null || stackLines === void 0 ? void 0 : stackLines[0]) === null || _c === void 0 ? void 0 : _c.split(" ")[1].trim()
        : "Anonymous";
    const fileNameLineNumber = stackLines === null || stackLines === void 0 ? void 0 : stackLines[(stackLines === null || stackLines === void 0 ? void 0 : stackLines.length) > 1 ? 1 : 0];
    const fileNames = (_e = (_d = fileNameLineNumber === null || fileNameLineNumber === void 0 ? void 0 : fileNameLineNumber.split("?")) === null || _d === void 0 ? void 0 : _d[0]) === null || _e === void 0 ? void 0 : _e.split("/");
    const fileName = fileNames === null || fileNames === void 0 ? void 0 : fileNames[(fileNames === null || fileNames === void 0 ? void 0 : fileNames.length) - 1];
    const lineNumber = (_h = (_g = (_f = fileNameLineNumber === null || fileNameLineNumber === void 0 ? void 0 : fileNameLineNumber.split("?")) === null || _f === void 0 ? void 0 : _f[1]) === null || _g === void 0 ? void 0 : _g.split(":")) === null || _h === void 0 ? void 0 : _h[1];
    return {
        functionName,
        fileName,
        lineNumber,
    };
}
exports.getCallStack = getCallStack;
// interface StateObject<T> {
//   state: T;
//   get<K extends keyof T>(key: K): T[K];
//   set<K extends keyof T>(key: K, value: T[K]): void;
// }
// export function XCarrier<T extends Object>(
//   classType: new () => T
// ): StateObject<T> {
//   const state: T = new classType();
//   return {
//     state: state,
//     get<K extends keyof T>(key: K): T[K] {
//       if (key in state) {
//         return state[key];
//       } else {
//         throw new Error(`Key '${key.toString()}' does not exist in the state.`);
//       }
//     },
//     set<K extends keyof T>(key: K, value: T[K]): void {
//       if (key in state) {
//         state[key] = value;
//       } else {
//         throw new Error(`Key '${key.toString()}' does not exist in the state.`);
//       }
//     },
//   };
// }
function findDiff(obj1, obj2, path = "") {
    const changes = {};
    if (typeof obj1 === "object" &&
        obj1 !== null &&
        typeof obj2 === "object" &&
        obj2 !== null) {
        for (const key in obj1) {
            const newPath = path ? `${path}.${key}` : key;
            if (obj2.hasOwnProperty(key)) {
                const nestedChanges = findDiff(obj1[key], obj2[key], newPath);
                Object.assign(changes, nestedChanges);
            }
            else {
                changes[`${newPath} [D]`] = "deleted";
            }
        }
        for (const key in obj2) {
            const newPath = path ? `${path}.${key}` : key;
            if (!obj1.hasOwnProperty(key)) {
                changes[`${newPath} [A]`] = obj2[key];
            }
        }
    }
    else if (obj1 !== obj2) {
        changes[`${path} [M]`] = obj2;
    }
    return changes;
}
exports.findDiff = findDiff;
const mountRefsCount = {};
function useXOnAction(fnCallback, actions) {
    (0, exports.useXChannel)("useX", (type) => {
        if (actions.includes(type)) {
            fnCallback();
        }
    });
}
exports.useXOnAction = useXOnAction;
function getUnderscoreMethods(obj, name) {
    const underscoreMethods = {};
    const methods = getMethodNames(obj);
    methods.forEach((method) => {
        if (method.startsWith("_") && typeof obj[method] === "function") {
            underscoreMethods[method] = obj[method].bind(exports.xRefs[name].state);
        }
    });
    return underscoreMethods;
}
function useX(CL, Selectors) {
    const [count, setCount] = (0, react_1.useState)(0);
    (0, react_1.useEffect)(() => {
        if (count > 0) {
            setTimeout(() => {
                (listeners === null || listeners === void 0 ? void 0 : listeners.onStateChange) && listeners.onStateChange();
            }, 200);
        }
    }, [count]);
    let label = CL.name;
    const intiate = () => {
        if (!exports.xRefs[label]) {
            let state = new CL();
            state = destructureWithProto(state);
            exports.xRefs[label] = {
                state,
                label,
                setLogs: [],
                refs: {},
                index: 0,
                xlogs: [],
                eventLogs: [],
            };
            exports.xRefs[label].selectors = Selectors ? new Selectors() : {};
            //@ts-ignore
            state && state.onChange && state.onChange();
            exports.xRefs[label].actions = buildActions(label);
        }
    };
    const setAgain = () => {
        if (!exports.xRefs[label]) {
            intiate();
        }
        exports.xRefs[label].dispatch = (fn, ...props) => {
            const timeStart = Date.now();
            const copy = deepClone(exports.xRefs[label].state);
            let errorOccured = false;
            let errorMessage = "";
            try {
                if (typeof fn === "function") {
                    fn.apply(exports.xRefs[label].state, props);
                    (0, exports.postMessage)("useX", fn);
                    // actions.push(fn);
                    // xRefs[label].state = { ...xRefs[label].state };
                }
            }
            catch (e) {
                console.error(e);
                errorOccured = true;
                errorMessage = e === null || e === void 0 ? void 0 : e.message;
            }
            let { fileName, functionName, lineNumber } = getCallStack();
            let fname = fileName.split("/")[fileName.split("/").length - 1];
            const updateSet = () => {
                var _a;
                let changeList = {};
                if (copy) {
                    changeList = findDiff(copy, exports.xRefs[label].state);
                    if (changeList && Object.keys(changeList).length > 0) {
                        [...Object.keys(changeList)].forEach((key) => {
                            changeList["state." + key] = changeList[key];
                            delete changeList[key];
                        });
                    }
                }
                Object.keys(changeList).forEach((path) => {
                    if (path) {
                        updateNestedObject(exports.xRefs[label].state, path
                            .split(".")
                            .slice(1, path.split(".").length - 1)
                            .join("."));
                    }
                });
                if (exports.xConfig.enableDebugging) {
                    debugger;
                    let payload = [...props].length > 0 ? props : undefined;
                    if ([...props].length > 0)
                        payload = buildPayload(fn, [...props]);
                    const log = {
                        fileName: fname.split("?")[0],
                        functionName: functionName || "Set",
                        lineNumber,
                        changeList,
                        payload,
                        index: exports.xRefs[label].index + 1,
                        name: fn.name || "",
                        errorOccured,
                        errorMessage,
                        duration: Date.now() - timeStart + " ms",
                        at: formatTime(new Date()),
                        time: +new Date(),
                    };
                    exports.xConfig.enableConsoleLogging &&
                        console.log("useX - " + log.name, log);
                    exports.xConfig.enableConsoleLogging &&
                        console.log("useX - updated state", (_a = exports.xRefs[label]) === null || _a === void 0 ? void 0 : _a.state);
                    exports.xRefs[label].setLogs.unshift(log);
                    exports.xRefs[label].index++;
                    exports.xRefs[label].setLogs.length > 15 && exports.xRefs[label].setLogs.pop();
                }
                Object.keys(changeList).length > 0 && setCount(count + 1);
            };
            exports.xRefs[label].state.onChange && exports.xRefs[label].state.onChange();
            updateSet();
            exports.xRefs[label].state = { ...exports.xRefs[label].state };
        };
        exports.xRefs[label].stateChanged = count;
        exports.xRefs[label].triggerEvent = (xEventobject) => {
            var _a;
            let state = exports.xRefs[label].state;
            if ((_a = state.events) === null || _a === void 0 ? void 0 : _a[xEventobject === null || xEventobject === void 0 ? void 0 : xEventobject.name]) {
                state.events[xEventobject.name] = { ...xEventobject };
                exports.xRefs[label].eventLogs.unshift({
                    [xEventobject.name]: "triggered at " + formatTimeExtended(formatTime(new Date())),
                });
                setCount(count + 1);
            }
            else {
                throw Error("event is not declared on X Class. refer to the documentation on xEvents!");
            }
        };
        exports.xRefs[label].set = (pathOfObjectToUpdate, value, nameOfSetOperation = "", stackTraceIndex = 4) => {
            const timeStart = Date.now();
            let errorOccured = false;
            let errorMessage = "";
            try {
                if (typeof pathOfObjectToUpdate === "string") {
                    setStateX(exports.xRefs[label].state, pathOfObjectToUpdate, value);
                }
            }
            catch (e) {
                console.error(e);
                errorOccured = true;
                errorMessage = e === null || e === void 0 ? void 0 : e.message;
            }
            const updateSet = () => {
                var _a;
                let { fileName, functionName, lineNumber } = getCallStack(stackTraceIndex);
                let fname = fileName.split("/")[fileName.split("/").length - 1];
                let changeList = {};
                changeList = { [pathOfObjectToUpdate]: value };
                const log = {
                    fileName: fname.split("?")[0],
                    functionName: functionName || "set",
                    lineNumber,
                    changeList,
                    payload: value,
                    at: formatTime(new Date()),
                    index: exports.xRefs[label].index + 1,
                    name: nameOfSetOperation || "set",
                    errorOccured,
                    errorMessage,
                    duration: Date.now() - timeStart + " ms",
                };
                exports.xConfig.enableConsoleLogging && console.log("useX - " + log.name, log);
                exports.xConfig.enableConsoleLogging &&
                    console.log("useX - updated state", (_a = exports.xRefs[label]) === null || _a === void 0 ? void 0 : _a.state);
                exports.xRefs[label].setLogs.unshift(log);
                exports.xRefs[label].index++;
                exports.xRefs[label].setLogs.length > 15 && exports.xRefs[label].setLogs.pop();
            };
            exports.xRefs[label].state.onChange && exports.xRefs[label].state.onChange();
            exports.xConfig.enableDebugging && updateSet();
            exports.xRefs[label].state = { ...exports.xRefs[label].state };
            pathOfObjectToUpdate && setCount(count + 1);
        };
        exports.xRefs[label].xlog = (logName, logValue) => {
            var _a, _b, _c, _d, _e, _f;
            if (exports.xConfig.enableDebugging) {
                (_b = (_a = exports.xRefs[label]) === null || _a === void 0 ? void 0 : _a.xlogs) === null || _b === void 0 ? void 0 : _b.unshift({ [logName]: logValue });
                if (((_d = (_c = exports.xRefs[label]) === null || _c === void 0 ? void 0 : _c.xlogs) === null || _d === void 0 ? void 0 : _d.length) > 20) {
                    (_f = (_e = exports.xRefs[label]) === null || _e === void 0 ? void 0 : _e.xlogs) === null || _f === void 0 ? void 0 : _f.pop();
                }
            }
        };
        exports.xRefs[label].getActions = getUnderscoreMethods(exports.xRefs[label].state, label);
        // xRefs[label].actionEvents = xEvents(getMethodNames(xRefs[label].actions));
    };
    setAgain();
    (0, react_1.useEffect)(() => {
        setAgain();
        if (mountRefsCount[label]) {
            throw Error("Don't intialise useX " +
                label +
                " again!. use 'getParentX(" +
                label +
                ")' to get the instance of already created useX instance of " +
                label);
        }
        else {
            mountRefsCount[label] = 1;
        }
        return () => {
            delete exports.xRefs[label];
            delete mountRefsCount[label];
            (listeners === null || listeners === void 0 ? void 0 : listeners.onStateChange) && listeners.onStateChange();
        };
    }, []);
    //
    return {
        // state: xRefs[label].state,
        // set: xRefs[label].set,
        // name: xRefs[label],
        // dispatch: xRefs[label].dispatch,
        // actions: xRefs[label].actions,
        // stateChanged: count,
        // plus: xRefs[label].set,
        // refs: xRefs[label].refs,
        // // onPlus: xRefs[label].onPlus,
        setSilently: (key, val) => {
            exports.xRefs[label].state[key] = val;
        },
        triggerEvent: exports.xRefs[label].triggerEvent,
        xlog: exports.xRefs[label].xlog,
        setItem: (key, newVal) => {
            exports.xRefs[label].set(key, newVal, "setItem", 5);
        },
        selectors: exports.xRefs[label].selectors,
        set: exports.xRefs[label].set,
        ...exports.xRefs[label].state,
        ...exports.xRefs[label].actions,
        ...exports.xRefs[label].getActions,
    };
}
exports.useX = useX;
function buildActions(label) {
    var _a;
    let methods = ((_a = exports.xRefs[label]) === null || _a === void 0 ? void 0 : _a.state) ? getMethodNames(exports.xRefs[label].state) : [];
    let actions = {};
    methods.forEach((item) => {
        actions[item] = function (...props) {
            var _a, _b;
            (_b = (_a = exports.xRefs[label]) === null || _a === void 0 ? void 0 : _a.dispatch) === null || _b === void 0 ? void 0 : _b.call(_a, exports.xRefs[label].state[item], ...props);
        };
    });
    return actions;
}
exports.buildActions = buildActions;
function destructureWithProto(obj) {
    const result = { ...obj };
    const prototype = Object.getPrototypeOf(obj);
    if (prototype) {
        const prototypeProps = Object.getOwnPropertyNames(prototype);
        for (const prop of prototypeProps) {
            if (prop)
                result[prop] = prototype[prop];
        }
    }
    return result;
}
function updateNestedObject(obj, path) {
    if (path) {
        const keys = path.split(".");
        const newObj = obj;
        let current = newObj;
        if (keys.length)
            for (let i = 0; i < keys.length; i++) {
                const key = keys[i];
                current[key] = Array.isArray(current[key])
                    ? [...current[key]]
                    : { ...current[key] };
                current = current[key];
            }
        return newObj;
    }
    return obj;
}
function setStateX(obj, path, value) {
    const keys = path.split(".");
    const newObj = obj;
    let current = newObj;
    for (let i = 0; i < keys.length; i++) {
        const key = keys[i];
        current[key] = Array.isArray(current[key])
            ? [...current[key]]
            : { ...current[key] };
        if (i + 1 !== keys.length) {
            current = current[key];
        }
        else {
            current[key] = value;
        }
    }
    return newObj;
}
exports.setStateX = setStateX;
const Collapsable = ({ children, label, isUseXState = true }) => {
    const [open, setOpen] = (0, react_1.useState)(false);
    return (react_1.default.createElement(react_1.default.Fragment, null,
        react_1.default.createElement("div", { key: label, style: {
                padding: "12px 15px",
                borderTop: "1px solid rgb(232 238 231)",
                borderLeft: !open ? "4px solid #CCC" : "4px solid rgb(2, 137, 101)",
                borderImage: "initial",
                background: "rgb(250 250 250)",
                cursor: "pointer",
                fontWeight: !open ? "normal" : 700,
                color: "rgb(92 92 92)",
                textAlign: "left",
                overflow: "auto",
                position: "sticky",
                top: 0,
                zIndex: 1000002,
            }, onMouseDown: () => setOpen(!open) },
            react_1.default.createElement("span", { style: {
                    display: "inline-block",
                    paddingLeft: "5px",
                    fontSize: "16px",
                } },
                react_1.default.createElement("b", null, label)),
            " ",
            !open && isUseXState && (react_1.default.createElement("b", { style: { float: "right", color: "green", fontSize: "small" } }, exports.xRefs[label].index > 0 ? exports.xRefs[label].index : ""))),
        open && (react_1.default.createElement("div", { style: {
                padding: "10px 30px",
                background: "rgb(252, 252, 252)",
                fontSize: "14px",
                paddingBottom: "45px",
            } }, children))));
};
exports.Collapsable = Collapsable;
const ErrorComponent = ({ Error, message }) => {
    console.error(Error);
    return (react_1.default.createElement("span", { title: (Error === null || Error === void 0 ? void 0 : Error.stack) || "", style: { color: "red" } },
        message,
        " check console for details"));
};
exports.ErrorComponent = ErrorComponent;
class ErrorBoundary extends react_1.Component {
    constructor(props) {
        super(props);
        this.state = {
            error: null,
            errorMessage: "",
        };
    }
    componentDidCatch(error) {
        this.setState({
            error,
            errorMessage: error.message,
        });
    }
    render() {
        const { error, errorMessage } = this.state;
        const { Error } = this.props;
        if (error) {
            return react_1.default.createElement(Error, { error: error, message: errorMessage });
        }
        return this.props && this.props.children ? (react_1.default.createElement(react_1.default.Fragment, null, this.props.children)) : (react_1.default.createElement(react_1.default.Fragment, null, "Error"));
    }
}
exports.ErrorBoundary = ErrorBoundary;
const LabelRenderer = ({ label }) => {
    return (react_1.default.createElement("span", null, label.endsWith("[M]") ? (react_1.default.createElement("span", { title: "Modified", style: { color: "#bc7a00" } },
        label.substr(0, label.length - 3),
        " ")) : label.endsWith("[A]") ? (react_1.default.createElement("span", { title: "Added", style: { color: "green" } },
        label.substr(0, label.length - 3),
        " ")) : label.endsWith("[D]") ? (react_1.default.createElement("span", { title: "Deleted", style: { color: "#df0000" } },
        label.substr(0, label.length - 3),
        " ")) : (react_1.default.createElement("span", null, label))));
};
exports.LabelRenderer = LabelRenderer;
const StateView = ({ state, boldFont = true, autoOpenFirstLevel = false, }) => {
    return (react_1.default.createElement(ErrorBoundary, { Error: exports.ErrorComponent },
        react_1.default.createElement("div", { style: { marginLeft: "-30px" } },
            react_1.default.createElement(exports.Treeview, { autoOpenFirstLevel: autoOpenFirstLevel, state: state, boldFont: boldFont }))));
};
exports.StateView = StateView;
const Switch = ({ State }) => {
    var _a, _b, _c, _d, _e;
    const [selectedTab, setSelectedTab] = (0, react_1.useState)(0);
    const tabs = ["State", "Dispatch Logs", "Events", "xLogs"];
    const [count, setCount] = (0, react_1.useState)(0);
    const spanStyle = (isSelected) => {
        return {
            border: " 1px solid #DDD",
            color: isSelected ? "white" : "#444",
            padding: "3px 10px",
            marginRight: "7px",
            borderRadius: "7px",
            background: isSelected ? "rgb(2 137 101)" : "none",
            display: "inline-block",
            verticalAlign: "top",
            width: "auto",
            textAlign: "center",
            cursor: "pointer",
        };
    };
    return (react_1.default.createElement("div", { style: { textAlign: "left" } },
        react_1.default.createElement("div", { style: {
                paddingBottom: "5px",
                width: "100%",
                margin: "0 auto",
                marginBottom: "10px",
                textAlign: "left",
            } }, tabs.map((item, i) => (react_1.default.createElement("span", { key: i, onMouseDown: () => setSelectedTab(i), 
            //@ts-ignore
            style: spanStyle(selectedTab === i) },
            item,
            " ",
            i === 1 && react_1.default.createElement(exports.ValueRenderer, { text: State.index }))))),
        react_1.default.createElement("div", { style: { display: selectedTab === 0 ? "block" : "none" } },
            react_1.default.createElement(exports.StateView, { state: State.state })),
        react_1.default.createElement("div", { style: { display: selectedTab === 1 ? "block" : "none" } },
            State.setLogs.length > 0 && (react_1.default.createElement("div", { style: { textAlign: "right" } },
                react_1.default.createElement("span", { style: { textDecoration: "underline", cursor: "pointer" }, onClick: () => {
                        State.setLogs = [];
                        State.index = 0;
                        setCount(count + 1);
                    } },
                    react_1.default.createElement("i", null, "Clear Logs")))), (_a = State.setLogs) === null || _a === void 0 ? void 0 :
            _a.map((log, index) => {
                let lastone = State.setLogs[index - 1];
                let timeDurationSinceLast = lastone ? lastone.time - log.time : 0;
                let groupLog = false;
                if (lastone &&
                    timeDurationSinceLast < 2000 &&
                    lastone.functionName === log.functionName) {
                    groupLog = true;
                }
                return (react_1.default.createElement("div", { key: " set " + index + log.name, style: {
                        // background: Timer(log.at) === "Just now" ? "#EEE" : "none",
                        borderTop: timeDurationSinceLast < 2000 || index == 0
                            ? "none"
                            : "1px solid #CCC",
                        marginBottom: "5px",
                        marginTop: groupLog ? "-10px" : "0px",
                        paddingBottom: "5px",
                        position: "relative",
                    } },
                    !groupLog && (react_1.default.createElement("div", { style: { textAlign: "center", marginTop: "10px" } },
                        react_1.default.createElement("span", { style: {
                                // backgroundColor: "#EEE",
                                padding: "2px 5px",
                                borderRadius: "5px",
                                fontWeight: "bold",
                                textAlign: "left",
                                fontSize: "16px",
                                // background: "#EFEFEF",
                            } }),
                        " ",
                        react_1.default.createElement("span", { style: { color: "#777" } }),
                        react_1.default.createElement("span", { style: {} },
                            react_1.default.createElement(TimeRenderer, { time: log.at })))),
                    react_1.default.createElement("div", { style: {
                            display: "inline-block",
                            position: "relative",
                            verticalAlign: "top",
                            width: "330px",
                        } },
                        react_1.default.createElement(exports.StateView, { autoOpenFirstLevel: false, state: {
                                [log.name]: {
                                    changes: log.changeList,
                                    payload: log.payload,
                                    "Called By": log.functionName,
                                    from: log.fileName,
                                    "triggered at": formatTimeExtended(log.at),
                                },
                            } || {} }),
                        " ",
                        react_1.default.createElement("div", { style: { position: "absolute", top: "6px", right: "50px" } },
                            "~ ",
                            log.duration),
                        react_1.default.createElement("div", { style: {
                                position: "absolute",
                                textAlign: "center",
                                marginTop: "10px",
                                right: "5px",
                                top: "-3px",
                            } }, log.index),
                        react_1.default.createElement("div", { title: log.errorOccured
                                ? "check console for error deails"
                                : "Success", style: {
                                position: "absolute",
                                textAlign: "center",
                                marginTop: "10px",
                                right: "30px",
                                top: "3px",
                                borderRadius: "30px",
                                width: "10px",
                                height: "10px",
                                background: log.errorOccured ? "red" : "green",
                            } }))));
            })),
        react_1.default.createElement("div", { style: { marginTop: "10px" } }),
        react_1.default.createElement("div", { style: { display: selectedTab === 2 ? "block" : "none" } },
            react_1.default.createElement("div", { style: { fontSize: "16px", fontWeight: "bold" } },
                "Registered Events (",
                ((_b = State.state) === null || _b === void 0 ? void 0 : _b.events) ? Object.keys((_c = State.state) === null || _c === void 0 ? void 0 : _c.events).length : 0,
                ")",
                " ",
                ":"),
            react_1.default.createElement("div", { style: { paddingLeft: "10px", marginBottom: "10px" } }, ((_d = State.state) === null || _d === void 0 ? void 0 : _d.events) &&
                Object.keys((_e = State.state) === null || _e === void 0 ? void 0 : _e.events).map((item) => (react_1.default.createElement("div", null,
                    react_1.default.createElement("b", null, item))))),
            react_1.default.createElement("div", { style: { fontSize: "16px", fontWeight: "bold" } },
                "Logs (",
                State.eventLogs.length.toString(),
                "):"),
            State.eventLogs.map((item, i) => (react_1.default.createElement("div", { style: { paddingLeft: "10px" } },
                react_1.default.createElement("span", null,
                    State.eventLogs.length - i,
                    " "),
                react_1.default.createElement("span", { style: { display: "inline-block" } },
                    " ",
                    react_1.default.createElement(exports.StateView, { state: item, autoOpenFirstLevel: true })))))),
        react_1.default.createElement("div", { style: { display: selectedTab === 3 ? "block" : "none" } },
            State.xlogs.length > 0 && (react_1.default.createElement("div", { style: { textAlign: "right" } },
                react_1.default.createElement("span", { style: { textDecoration: "underline", cursor: "pointer" }, onClick: () => {
                        State.xlogs = [];
                        setCount(count + 1);
                    } },
                    react_1.default.createElement("i", null, "Clear Logs")))),
            " ",
            (State === null || State === void 0 ? void 0 : State.xlogs) &&
                (State === null || State === void 0 ? void 0 : State.xlogs.map((log, i) => (react_1.default.createElement("div", { key: State.xlogs.length - i, style: { borderBottom: "1px solid #EEE" } },
                    react_1.default.createElement(exports.StateView, { state: log }))))))));
};
exports.Switch = Switch;
const SwitchY = ({ State }) => {
    const [selectedTab, setSelectedTab] = (0, react_1.useState)(0);
    const tabs = ["data", "errors", "globalError", "logs"];
    const [count, setCount] = (0, react_1.useState)(0);
    const spanStyle = (isSelected) => {
        return {
            border: " 1px solid #DDD",
            color: isSelected ? "white" : "#444",
            padding: "3px 10px",
            marginRight: "7px",
            borderRadius: "7px",
            background: isSelected ? "rgb(2 137 101)" : "none",
            display: "inline-block",
            verticalAlign: "top",
            width: "auto",
            textAlign: "center",
            cursor: "pointer",
        };
    };
    return (react_1.default.createElement("div", { style: { textAlign: "left" } },
        react_1.default.createElement("div", { style: {
                paddingBottom: "5px",
                width: "100%",
                margin: "0 auto",
                marginBottom: "10px",
                textAlign: "left",
            } }, tabs.map((item, i) => (react_1.default.createElement("span", { key: i, onMouseDown: () => setSelectedTab(i), 
            //@ts-ignore
            style: spanStyle(selectedTab === i) }, item)))),
        react_1.default.createElement("div", { style: { display: selectedTab === 0 ? "block" : "none" } },
            react_1.default.createElement(exports.StateView, { state: State.data })),
        react_1.default.createElement("div", { style: { display: selectedTab === 1 ? "block" : "none" } },
            react_1.default.createElement(exports.StateView, { state: State.errors })),
        react_1.default.createElement("div", { style: { display: selectedTab === 2 ? "block" : "none" } },
            react_1.default.createElement("div", null, State.globalError)),
        react_1.default.createElement("div", { style: { display: selectedTab === 3 ? "block" : "none" } },
            State.logs.length > 0 && (react_1.default.createElement("div", { style: { textAlign: "right" } },
                react_1.default.createElement("span", { style: { textDecoration: "underline", cursor: "pointer" }, onClick: () => {
                        State.logs = [];
                        // State.index = 0;
                        setCount(count + 1);
                    } },
                    react_1.default.createElement("i", null, "Clear Logs")))),
            State.logs.map((log, index) => (react_1.default.createElement("div", { key: index, style: { borderBottom: "1px solid #EEE" } },
                " ",
                react_1.default.createElement(exports.StateView, { state: log })))))));
};
exports.SwitchY = SwitchY;
function formatTime(date) {
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    const seconds = String(date.getSeconds()).padStart(2, "0");
    const milliseconds = String(date.getMilliseconds()).padStart(3, "0");
    return `${hours}:${minutes}:${seconds}:${milliseconds}`;
}
function XPlusWrapper(props) {
    const { enableDevTools = true, keepOpen = false } = props;
    return (react_1.default.createElement(react_1.default.Fragment, null,
        react_1.default.createElement(ErrorBoundary, { Error: exports.ErrorComponent },
            react_1.default.createElement("div", { style: { paddingRight: keepOpen ? "400px" : "0px" } },
                " ",
                props.children && props.children)),
        enableDevTools && (react_1.default.createElement(ErrorBoundary, { Error: exports.ErrorComponent },
            react_1.default.createElement(exports.UseXDevTools, { ...props })))));
}
exports.XPlusWrapper = XPlusWrapper;
const Treeview = ({ state, autoOpenFirstLevel = false }) => {
    const [openList, setOpen] = (0, react_1.useState)([]);
    (0, react_1.useEffect)(() => {
        setOpen(autoOpenFirstLevel && typeof state === "object" ? Object.keys(state) : []);
    }, []);
    const toggleOpen = (key) => {
        if (openList.includes(key)) {
            setOpen(openList.filter((item) => item !== key));
        }
        else {
            setOpen([...openList, key]);
        }
    };
    return (react_1.default.createElement(ErrorBoundary, { Error: exports.ErrorComponent },
        react_1.default.createElement("div", { style: {
                paddingLeft: "25px",
                textAlign: "left",
                paddingBottom: "2px",
                minWidth: "300px",
                height: "auto",
                transition: "height 0.3s ease",
                color: "rgb(92 92 92)",
            } },
            " ",
            Object.keys(state).length === 0 && (react_1.default.createElement("i", { style: { color: "#999" } },
                Array.isArray(state) ? "Array " : "Object ",
                " is Empty")),
            Object.keys(state)
                .filter((key) => typeof state[key] !== "function")
                .map((item, i) => {
                return typeof state[item] === "object" && state[item] !== null ? (react_1.default.createElement("div", { key: i },
                    react_1.default.createElement("div", { className: "x-devtools-treview-header", style: {
                            cursor: "pointer",
                            marginTop: "003px",
                            paddingBottom: "5px",
                            paddingLeft: "4px",
                        }, onMouseDown: () => toggleOpen(item) },
                        " ",
                        react_1.default.createElement("b", null,
                            react_1.default.createElement("span", { style: { display: "inline-block", paddingTop: "5px" } },
                                react_1.default.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", height: "13", viewBox: "0 -960 960 960", width: "24", style: {
                                        transform: !openList.includes(item)
                                            ? "rotate(-32deg)"
                                            : "rotate(60deg)",
                                        transition: "transform ease 0.2s",
                                        marginRight: "0px",
                                        fill: "#444",
                                    } },
                                    react_1.default.createElement("path", { d: "m80-160 400-640 400 640H80Z" }))),
                            react_1.default.createElement(exports.LabelRenderer, { label: item }),
                            " "),
                        ":",
                        " ",
                        Array.isArray(state[item]) ? (react_1.default.createElement("b", null,
                            react_1.default.createElement("i", { title: "Array", style: { color: "#555", fontSize: "12px" } }, state[item].length > 0
                                ? buildObjectOrArrayPreview(state[item])
                                : " []"))) : (react_1.default.createElement("b", null,
                            react_1.default.createElement("i", { title: "Object", style: { color: "#555", fontSize: "12px" } }, Object.keys(state[item]).length > 0
                                ? buildObjectOrArrayPreview(state[item])
                                : " {}")))),
                    openList.includes(item) &&
                        state[item] &&
                        typeof state[item] === "object" && (react_1.default.createElement(exports.Treeview, { state: state[item] })))) : (react_1.default.createElement("div", { style: { marginTop: "3px", width: "auto" } },
                    react_1.default.createElement("b", { style: { marginLeft: "10px" } },
                        react_1.default.createElement(exports.LabelRenderer, { label: item }),
                        " "),
                    ": ",
                    react_1.default.createElement(exports.ValueRenderer, { text: state[item] })));
            }))));
};
exports.Treeview = Treeview;
const UseXDevTools = ({ XIconPosition = { bottom: "50px", right: "50px" }, enableConsoleLogging = false, keepOpen = false, hideXPlusIcon = false, disableToggleESCKey = false, }) => {
    const [showTools, setShowTools] = (0, react_1.useState)(keepOpen || false);
    const [count, setCount] = (0, react_1.useState)(0);
    (0, react_1.useEffect)(() => {
        function handleKeyPress(event) {
            if (event.key === "Escape") {
                setShowTools(keepOpen || !showTools);
            }
        }
        if (!disableToggleESCKey) {
            window.addEventListener("keydown", handleKeyPress);
            return () => {
                window.removeEventListener("keydown", handleKeyPress);
            };
        }
    }, [showTools, setShowTools]);
    (0, react_1.useEffect)(() => {
        listeners.onStateChange = () => {
            setTimeout(() => setCount(count + 1), 50);
        };
        return () => {
            listeners.onStateChange = null;
        };
    }, [setCount, count]);
    exports.xConfig.enableDebugging = true;
    exports.xConfig.enableConsoleLogging = enableConsoleLogging;
    return (react_1.default.createElement(ErrorBoundary, { Error: exports.ErrorComponent },
        react_1.default.createElement("div", { id: "xplus-devtools-container" },
            " ",
            react_1.default.createElement("div", { id: "usex-devtools", style: {
                    zIndex: 1000000000,
                    height: "100%",
                    width: "420px",
                    maxWidth: "100%",
                    position: "fixed",
                    // background: "rgb(250,250,250)",
                    background: "white",
                    transition: "right 0.2s ",
                    top: 0,
                    right: showTools ? "0px" : "-420px",
                    color: "#444",
                    overflow: "auto",
                    boxShadow: "rgb(202 204 204) 0px 0px 10px 0px",
                    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"',
                } },
                react_1.default.createElement("div", { style: {
                        textAlign: "center",
                        background: "white",
                        borderLeft: "1px solid #CCC",
                        padding: "10px",
                    } },
                    react_1.default.createElement("span", { style: { fontWeight: "bold", fontSize: "18px" } }, "x-plus Dev Tools")),
                react_1.default.createElement(ErrorBoundary, { Error: exports.ErrorComponent }, Object.keys(exports.xRefs).map((key) => {
                    const stateValue = exports.xRefs[key];
                    return stateValue ? (react_1.default.createElement(ErrorBoundary, { Error: exports.ErrorComponent },
                        react_1.default.createElement("div", { key: key },
                            react_1.default.createElement(exports.Collapsable, { label: key, state: stateValue },
                                react_1.default.createElement(ErrorBoundary, { Error: exports.ErrorComponent },
                                    react_1.default.createElement(exports.Switch, { State: stateValue })))))) : (react_1.default.createElement(react_1.default.Fragment, null));
                })),
                react_1.default.createElement(ErrorBoundary, { Error: exports.ErrorComponent }, Object.keys(exports.yRefs).map((key) => {
                    const stateValue = exports.yRefs[key];
                    return stateValue ? (react_1.default.createElement(ErrorBoundary, { Error: exports.ErrorComponent },
                        react_1.default.createElement("div", { key: key },
                            react_1.default.createElement(exports.Collapsable, { label: key + " (XForm)", state: stateValue, isUseXState: false },
                                react_1.default.createElement(ErrorBoundary, { Error: exports.ErrorComponent },
                                    react_1.default.createElement(exports.SwitchY, { State: stateValue })))))) : (react_1.default.createElement(react_1.default.Fragment, null));
                })),
                Object.keys(exports.xRefs).length === 0 && (react_1.default.createElement("div", { style: { textAlign: "center", marginTop: "10px" } },
                    " ",
                    react_1.default.createElement("i", null, "No States are created using useX")))),
            !hideXPlusIcon && (react_1.default.createElement("div", { onMouseDown: () => {
                    setShowTools(keepOpen || !showTools);
                }, id: "usex-devtools-holder", style: {
                    zIndex: 1000000001,
                    width: "50px",
                    height: "50px",
                    //background: "#E74C3C",
                    background: "green",
                    borderRadius: "50px",
                    position: "fixed",
                    boxShadow: "0px 0px 10px 1px #CCC",
                    cursor: "pointer",
                    ...XIconPosition,
                } },
                react_1.default.createElement("span", { style: {
                        left: "14px",
                        position: "absolute",
                        top: "3px",
                        fontFamily: '"Comic Sans MS", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"',
                        fontWeight: "bold",
                        fontSize: "25px",
                        color: "white",
                        fontStyle: "italic",
                    } },
                    "x",
                    react_1.default.createElement("span", { style: {
                            display: "inline-block",
                            marginTop: "6px",
                            fontSize: "20px",
                            verticalAlign: "top",
                        } }, "+")))))));
};
exports.UseXDevTools = UseXDevTools;
const ValueRenderer = ({ text }) => {
    const [highlighted, setHighlighted] = (0, react_1.useState)(false);
    const [firstRender, setFirstRender] = (0, react_1.useState)(true);
    (0, react_1.useEffect)(() => {
        if (!firstRender) {
            setHighlighted(true);
            const timer = setTimeout(() => {
                setHighlighted(false);
            }, 300);
            return () => clearTimeout(timer);
        }
        else {
            setFirstRender(false);
        }
    }, [text]);
    const highlightStyle = highlighted
        ? {
            backgroundColor: "rgba(0, 255, 0, 0.5)",
            transition: "background-color 0s",
        }
        : {
            backgroundColor: "rgba(0, 255, 0, 0)",
            transition: "background-color 2s",
        };
    return (react_1.default.createElement("span", { title: text + "", style: {
            ...highlightStyle,
            padding: "0px 5px",
            borderRadius: "4px",
        } }, text === null ? (react_1.default.createElement("span", { style: { color: "orange" } }, "null")) : text === undefined ? (react_1.default.createElement("span", { style: { color: "orange" } }, "undefined")) : typeof text === "function" ? (react_1.default.createElement("b", null, "Function")) : text === "" ? (react_1.default.createElement("i", null, "''")) : typeof text === "string" ? (react_1.default.createElement("span", { style: { color: "#444" } }, text)) : ((text + "").slice(0, 100) + "" + ((text + "").length > 100 ? "..." : ""))));
};
exports.ValueRenderer = ValueRenderer;
exports.XFetchConfig = {
    onBeforeFetch: undefined,
};
async function xFetch(url = "/", method = "get", payload = null, qsObj = {}, headers = {}, signal = null) {
    // Create query string from qsObj
    const options = {
        url,
        method,
        headers: {
            "Content-Type": "application/json",
            ...headers,
        },
        qsObj,
        payload,
    };
    exports.XFetchConfig.onBeforeFetch && (await exports.XFetchConfig.onBeforeFetch(options));
    // if (payload) options.body = JSON.stringify(payload);
    if (options.qsObj) {
        const queryString = Object.keys(options.qsObj)
            .map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(options.qsObj[key])}`)
            .join("&");
        url += `?${queryString}`;
    }
    return await fetch(url, {
        headers: options.headers || {},
        body: options.payload ? JSON.stringify(options.payload) : undefined,
        method: options.method,
        signal,
    });
    // const data = await response.json();
    // if (response.ok) {
    //   return data; // Resolve with the data if the API call is successful
    // } else {
    //
    //   throw new Error(
    //     JSON.stringify({
    //       status: response.status,
    //       statusText: response.statusText,
    //       error: response.body,
    //     })
    //   );
    // }
}
exports.xFetch = xFetch;
const useXFetch = (url = "/", qsObj = {}, method = "get", payload = null, headers = {}) => {
    const [isLoading, setIsLoading] = (0, react_1.useState)(false);
    const [error, setError] = (0, react_1.useState)(null);
    const [data, setData] = (0, react_1.useState)(null);
    const [status, setStatus] = (0, react_1.useState)("");
    const [count, setCount] = (0, react_1.useState)(0);
    const [loadSilently, setLoadSilently] = (0, react_1.useState)(false);
    const [statusCode, setStatusCode] = (0, react_1.useState)(0);
    const [controller, setController] = (0, react_1.useState)(null);
    const cancel = () => {
        if (controller && controller.abort())
            setStatus("cancelled");
        setController(null);
    };
    (0, react_1.useEffect)(() => {
        const doit = () => {
            if (count > 0) {
                if (controller) {
                    cancel();
                    setCount(count + 1);
                }
                else {
                    !loadSilently && setIsLoading(true);
                    setError(null);
                    setStatus("loading");
                    const controller = new AbortController();
                    setController(controller);
                    xFetch(url, method, payload, qsObj, headers, controller.signal)
                        .then(async (response) => {
                        setStatusCode(response.status);
                        if (response.ok) {
                            setData(await response.json());
                            setStatus("success");
                            setError(null);
                        }
                        else {
                            setError({
                                body: await response.json(),
                                message: "error occured",
                            });
                            setStatus("error");
                            setData(null);
                        }
                    })
                        .catch((error) => {
                        setError({ body: error, message: (error === null || error === void 0 ? void 0 : error.message) || "" });
                    })
                        .finally(() => {
                        setController(null);
                        setIsLoading(false);
                        setLoadSilently(false);
                    });
                }
            }
        };
        doit();
    }, [count]);
    (0, react_1.useEffect)(() => {
        return () => {
            cancel();
        };
    }, []);
    const call = () => {
        setCount(count + 1);
    };
    const callSilently = () => {
        setCount(count + 1);
        setLoadSilently(true);
    };
    return {
        isLoading,
        data,
        error,
        status,
        call,
        cancel,
        callSilently,
        statusCode,
    };
};
exports.useXFetch = useXFetch;
const useXAsync = (asyncFunction) => {
    const [isLoading, setIsLoading] = (0, react_1.useState)(false);
    const [data, setData] = (0, react_1.useState)(null);
    const [error, setError] = (0, react_1.useState)(null);
    const [status, setStatus] = (0, react_1.useState)("idle");
    const call = async (...args) => {
        if (!isLoading) {
            setIsLoading(true);
            setStatus("loading");
            setError(null);
            try {
                const result = await asyncFunction(...args);
                setData(result);
                setError(null);
                setStatus("success");
            }
            catch (err) {
                if ((err === null || err === void 0 ? void 0 : err.name) !== "AbortError") {
                    setError(err);
                    setData(null);
                    setStatus("error");
                }
            }
            finally {
                setIsLoading(false);
            }
        }
    };
    return {
        isLoading,
        data,
        error,
        status,
        call,
    };
};
exports.useXAsync = useXAsync;
function hasNonEmptyValue(obj) {
    for (let key in obj) {
        if (obj[key] !== null && obj[key] !== undefined) {
            if (typeof obj[key] === "string" && obj[key].trim() !== "") {
                return true;
            }
            else if (typeof obj[key] === "object" && hasNonEmptyValue(obj[key])) {
                return true;
            }
        }
    }
    return false;
}
exports.hasNonEmptyValue = hasNonEmptyValue;
// type Setters<T> = {
//   [K in keyof T as `set${Capitalize<string & K>}`]: (val: any) => void;
// };
// function generateSetters<T>(props: new ()=> T, set: Function): Setters<T> {
//   const setters: any = {};
//   for (const key in props) {
//     if (Object.prototype.hasOwnProperty.call(props, key)) {
//       const capitalizedKey = key.charAt(0).toUpperCase() + key.slice(1);
//       const setterName = `set${capitalizedKey}` as `set${Capitalize<
//         string & typeof key
//       >}`;
//       setters[setterName] = (newVal: any) => {
//         set(() => {
//           props[key] = newVal;
//         });
//       };
//     }
//   }
//   return setters as Setters<T>;
// }
// Example usage:
/// set("a", 10);
/// set();
///
function useXForm(CL, validateForm) {
    const name = CL.name;
    const [globalError, setGlobalError] = (0, react_1.useState)([]);
    const [data, setD] = (0, react_1.useState)(new CL());
    const [showValidations, setShowValidations] = (0, react_1.useState)(false);
    const resetErrors = () => {
        return resetPrimitiveValues(deepClone(data));
    };
    const [errors, setE] = (0, react_1.useState)(resetErrors());
    const [count, setCount] = (0, react_1.useState)(0);
    const setData = (fn) => {
        const copy = deepClone(data);
        typeof fn === "function" && fn();
        const changeList = findDiff(copy, data);
        const logs = exports.yRefs[name].logs;
        Object.keys(changeList).forEach((key) => {
            logs.unshift({ [key]: changeList[key] });
            if (logs.length > 20) {
                logs.pop();
            }
        });
        resetErrors();
        showValidations && validateForm(data, errors);
        if (hasNonEmptyValue(errors)) {
        }
        else {
            setShowValidations(false);
        }
        setCount(count + 1);
        //@ts-ignore
        setD(Array.isArray(data) ? [...data] : { ...data });
    };
    const setErrors = (fn) => {
        typeof fn === "function" && fn();
        setCount(count + 1);
        setE({ ...errors });
    };
    if (!exports.yRefs[name]) {
        exports.yRefs[name] = {
            logs: [],
        };
    }
    (0, react_1.useEffect)(() => {
        return () => {
            delete exports.yRefs[name];
        };
    }, []);
    exports.yRefs[name] = {
        ...exports.yRefs[name],
        data,
        errors,
        resetForm: (resetWith = new CL()) => {
            setD(resetWith);
            setTimeout(() => {
                resetErrors();
                setShowValidations(false);
            }, 100);
        },
        setData,
        setErrors,
        globalError,
        setGlobalError,
        set: (path, newVal) => {
            setData(() => {
                setStateX(data, path, newVal);
            });
        },
        setItem: (key, newVal) => {
            setData(() => {
                data[key] = newVal;
            });
        },
        validate: () => {
            const _globalError = validateForm(data, errors);
            setShowValidations(true);
            _globalError && setGlobalError(_globalError);
            setCount(count + 1);
            if (hasNonEmptyValue(errors)) {
                return false;
            }
            else {
                return true;
            }
        },
        resetErrors,
    };
    return exports.yRefs[name];
    /// { }
    /// errors["test.test2"];
}
exports.useXForm = useXForm;
function getParentXForm(CL) {
    return exports.yRefs[CL.name];
}
exports.getParentXForm = getParentXForm;
// export function useXForm<T>(Obj: T, validateForm: Function) {
//   const [data, setD] = useState<T>(Obj);
//   const [showValidations, setShowValidations] = useState(false);
//   const resetErrors = () => {
//     return resetPrimitiveValues(deepClone(data));
//   };
//   const [errors, setE] = useState<T>(resetErrors());
//   const [count, setCount] = useState(0);
//   const setData = (fn: Function) => {
//     typeof fn === "function" && fn();
//     resetErrors();
//     showValidations && validateForm(data, errors);
//     if (hasNonEmptyValue(errors)) {
//     } else {
//       setShowValidations(false);
//     }
//     setCount(count + 1);
//     //@ts-ignore
//     setD(Array.isArray(data) ? [...data] : { ...data });
//   };
//   const setErrors = (fn: Function) => {
//     typeof fn === "function" && fn();
//     setCount(count + 1);
//     setE({ ...errors });
//   };
//   return {
//     data,
//     errors,
//     resetForm: (resetWith: any = Obj) => {
//       setD(resetWith);
//       setTimeout(() => resetErrors(), 100);
//     },
//     setData,
//     // showErrors: showValidations,
//     // setShowErros: setShowValidations,
//     setErrors,
//     validate: (): boolean => {
//       validateForm(data, errors);
//       setShowValidations(true);
//       setCount(count + 1);
//       if (hasNonEmptyValue(errors)) {
//         return false;
//       } else {
//         return true;
//       }
//     },
//     resetErrors,
//   };
// }
function resetPrimitiveValues(obj) {
    // Base case: if obj is not an object, return an empty string
    if (typeof obj !== "object" || obj === null) {
        return "";
    }
    // Recursive case: obj is an object, so we iterate over its properties
    for (let key in obj) {
        if (obj.hasOwnProperty(key)) {
            // Reset primitive values to an empty string
            if (typeof obj[key] !== "object" || obj[key] === null) {
                obj[key] = "";
            }
            else {
                // Recursively reset values in nested objects
                obj[key] = resetPrimitiveValues(obj[key]);
            }
        }
    }
    return obj;
}
// usePrimitive
function useQ(val) {
    const setState = (val) => {
        set({ ...state, val });
    };
    const [state, set] = (0, react_1.useState)({
        val,
        set: setState,
    });
    state.set = setState;
    return {
        ...state,
        setQ: (pathToObjectToChange, newVal) => {
            setStateX(state, pathToObjectToChange.split(".").slice(1).join("."), newVal);
            setState(state.val);
        },
    };
}
exports.useQ = useQ;
function xEvents(arr) {
    const result = {};
    for (const item of arr) {
        result[item] = { name: item };
    }
    return result;
}
exports.xEvents = xEvents;
function usePagination(initialPage = 1, initialTotalPages = -1, initialItemsPerPage = 10) {
    const [currentPage, setPage] = (0, react_1.useState)(initialPage);
    const [totalPages, setTotalPages] = (0, react_1.useState)(initialTotalPages);
    const [itemsPerPage, setItemsPerPage] = (0, react_1.useState)(initialItemsPerPage);
    const next = () => {
        setPage((prevPage) => prevPage + 1);
    };
    const prev = () => {
        setPage((prevPage) => Math.max(prevPage - 1, 1));
    };
    const resetPage = () => {
        setPage(1);
        setTotalPages(-1);
    };
    return {
        currentPage,
        setPage,
        next,
        prev,
        setTotalPages,
        itemsPerPage,
        totalPages,
        setItemsPerPage,
        resetPage,
    };
}
exports.usePagination = usePagination;
function TimeRenderer({ time }) {
    const [count, setCount] = (0, react_1.useState)(0);
    (0, react_1.useEffect)(() => {
        const clear = setInterval(() => {
            setCount(count + 1);
        }, 10000);
        return () => {
            clearInterval(clear);
        };
    }, [count]);
    return react_1.default.createElement("span", null, Timer(time));
}
function hasScrollReachedTheEnd(event, reverse = false) {
    if (event.target === document) {
        // Document scroll
        const windowHeight = window.innerHeight;
        const scrollY = window.scrollY;
        const documentHeight = Math.max(document.body.scrollHeight, document.documentElement.scrollHeight);
        if (reverse) {
            return scrollY === 0;
        }
        else {
            return scrollY + windowHeight >= documentHeight;
        }
    }
    else if (event.target instanceof HTMLElement) {
        // Element scroll
        const element = event.target;
        const scrollTop = element.scrollTop;
        const scrollHeight = element.scrollHeight;
        const clientHeight = element.clientHeight;
        if (reverse) {
            return scrollTop === 0;
        }
        else {
            return scrollTop + clientHeight >= scrollHeight;
        }
    }
    else {
        // Window scroll
        const scrollHeight = document.documentElement.scrollHeight;
        const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
        const clientHeight = window.innerHeight;
        if (reverse) {
            return scrollTop === 0;
        }
        else {
            return scrollTop + clientHeight >= scrollHeight;
        }
    }
}
exports.hasScrollReachedTheEnd = hasScrollReachedTheEnd;
function deepClone(obj) {
    if (obj === null || typeof obj !== "object") {
        return obj;
    }
    if (Array.isArray(obj)) {
        return obj.map((item) => deepClone(item));
    }
    return Object.keys(obj).reduce((acc, key) => {
        acc[key] = deepClone(obj[key]);
        return acc;
    }, {});
}
exports.deepClone = deepClone;
function getMethodNames(obj) {
    const methodNames = [];
    let prototype = obj;
    while (prototype && prototype !== Object.prototype) {
        const keys = Reflect.ownKeys(prototype);
        keys.forEach((key) => {
            const value = prototype[key];
            if (typeof value === "function" && key !== "constructor") {
                methodNames.push(key);
            }
        });
        prototype = Object.getPrototypeOf(prototype);
    }
    return methodNames;
}
function getFunctionParameterNames(func) {
    const functionString = func.toString();
    const parameterList = functionString
        .slice(functionString.indexOf("(") + 1, functionString.lastIndexOf(")"))
        .split(",")
        .map((param) => param.trim());
    const namedParameters = [];
    let isRestParameter = false;
    for (const param of parameterList) {
        if (param.startsWith("...")) {
            // Handle rest parameter
            const paramName = param.substring(3).trim();
            isRestParameter = true;
            // Add the rest parameter and exit the loop
            namedParameters.push(`...${paramName}`);
            break;
        }
        else if (param.includes("{") || param.includes("[")) {
            throw new Error("Destructuring or invalid parameter found");
        }
        else {
            // Handle named parameter
            const defaultIndex = param.indexOf("=");
            if (defaultIndex !== -1) {
                // Handle default parameter
                const paramName = param.substring(0, defaultIndex).trim();
                namedParameters.push(paramName);
            }
            else {
                namedParameters.push(param);
            }
        }
    }
    if (isRestParameter) {
        // If there's a rest parameter, return just that
        return namedParameters;
    }
    else {
        // Return the named parameters
        return namedParameters;
    }
}
function objFromArray(keys, values) {
    if (keys.length > values.length) {
        throw new Error("Keys array is longer than values array");
    }
    const result = {};
    for (let i = 0; i < keys.length; i++) {
        const key = keys[i];
        if (key.startsWith("...")) {
            const restKey = key.substring(3);
            result[restKey] = values.slice(i);
            break;
        }
        else {
            result[key] = values[i];
        }
    }
    return result;
}
// function buildFakePropsByIndex(length: number) {
//   let t = [];
//   for (let i = 1; i < length+1; i++) {
//     t.push("prop" + i);
//   }
//   return t;
// }
function buildPayload(fn, props) {
    try {
        const params = getFunctionParameterNames(fn);
        return params.join("").trim().split("").length > 0
            ? objFromArray(params, props)
            : props;
    }
    catch (e) {
        return props;
    }
}
function buildObjectOrArrayPreview(obj) {
    let val = Object.keys(obj).slice(0, 5).join(", ");
    if (val.length > 10)
        val = val.substring(0, 15) + "...";
    else if (Object.keys(obj).length > 4) {
        val = val + "...";
    }
    return Array.isArray(obj) ? "[" + val + "]" : "{" + val + "}";
}
function Timer(targetTime) {
    if (!targetTime || typeof targetTime !== "string") {
        return "";
    }
    const now = new Date();
    const target = new Date();
    const [hh, mm, ss, ms] = targetTime.split(":").map(Number);
    target.setHours(hh);
    target.setMinutes(mm);
    target.setSeconds(ss);
    target.setMilliseconds(ms);
    const timeDifference = now - target;
    if (timeDifference < 2000) {
        return "Just now";
    }
    else if (timeDifference < 60000) {
        const secondsAgo = Math.floor(timeDifference / 1000);
        return `${secondsAgo} s ago`;
    }
    else if (timeDifference < 3600000) {
        const minutesAgo = Math.floor(timeDifference / 60000);
        return `${minutesAgo} m ago`;
    }
    else {
        return targetTime;
    }
}
function formatTimeExtended(timeString) {
    const [hh, mm, ss, ms] = timeString.split(":").map(Number);
    const date = new Date(); // Create a new Date object
    date.setHours(hh);
    date.setMinutes(mm);
    date.setSeconds(ss);
    date.setMilliseconds(ms);
    let hours = date.getHours();
    let minutes = date.getMinutes();
    let seconds = date.getSeconds();
    let milliseconds = date.getMilliseconds();
    const amPm = hours >= 12 ? "pm" : "am";
    if (hours > 12) {
        hours -= 12;
    }
    else if (hours === 0) {
        hours = 12;
    }
    const formattedTime = hours.toString().padStart(2, "0") +
        ":" +
        minutes.toString().padStart(2, "0") +
        " " +
        amPm +
        ", " +
        seconds.toString() +
        "s, " +
        milliseconds.toString() +
        "ms";
    return formattedTime;
}
/// useX(CL);
//# sourceMappingURL=useX.js.map