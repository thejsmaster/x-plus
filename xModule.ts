// export function effect(fn: () => void, stores: any[]) {
//   stores.forEach((store) => {
//     if (typeof store.subscribe === "function") {
//       store.subscribe(() => {
//         fn();
//       });
//     }
//   });
//   fn();
// }
// export function setUp<T>(fn: () => () => T) {
//   listenToStoreAccess = true;
//   const getState = fn(); // calculate the stores
//   listenToStoreAccess = false;
//   const storesUsed = new Set<any>(storesCreatedOrUsed);
//   storesCreatedOrUsed.clear();
//   const subscribe = () => {
//     const unsubs = Array.from(storesUsed).map((store) => {
//       if (typeof store.subscribe === "function") {
//         return store.subscribe(() => {
//           console.log(store.getState());
//         });
//       } else {
//         return () => {};
//       }
//     });
//     return () => unsubs.forEach((unsub) => unsub());
//   };

//   return {
//     getState,
//     subscribe,
//     reset: () => {
//       storesUsed.forEach((store) => {
//         store.reset();
//       });
//     },
//   };
// }

// export const useSetup = (fn: () => () => any, resetOnUnmount = false) => {
//   const { getState, subscribe, reset } = setUp(fn);
//   useEffect(() => resetOnUnmount && reset, []);
//   return useSyncExternalStore(subscribe, getState);
// };
