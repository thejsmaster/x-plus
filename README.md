### Simple and Efficient State Management - Just 0.3kb Gzipped

x-plus is the smallest state management library for react but can be used in aany javascript application. It's very simple and very straightforward.

### How to use

```typescript
import { x } from "x-plus";

const countX = x({ count: 0 });
```

You just created an immutable store with x.

```typescript
countX.getState(); // { count: 0 }
```

You can use **getState** to get the current state.

```typescript
countX.setState({ count: 1 });
```

You can use **setState** to set the state.

```typescript
countX.reset();
```

You can use **reset** to reset the state to initial state.

```typescript
countX.subscribe((state) => {
  console.log(state);
});
```

You can use **subscribe** to subscribe to state changes.

```typescript
const unsubscribe = countX.subscribe((state) => {
  console.log(state);
});
unsubscribe();
```

You can unsubscribe from state changes.

use it in a react component like this:

```typescript
  const [count, setCount] = useX(countX);
}
```

you can use useX hook to get the state, setState similar to useState.

```typescript
countX.update((state) => {
  state.count++;
});
```

using `immer-lite` you can also **update** the state directly using update function. you can see in this example that we are not returning new state but updating the state directly.

for this you need to install `immer-lite` as a dependency.

```bash
npm install immer-lite
```

### Stackblitz Example

[stackblitz example](https://stackblitz.com/edit/vitejs-vite-aj3kdd?file=src%2Fcreate.ts,src%2FApp.tsx&terminal=dev)

### Counter React App Example

```typescript
import { x, useX } from "x-plus";

const countX = x({ count: 0 }));

function App() {
  const [count, setCount] = useX(countX);
  const incr = () => setCount(count + 1);
  return (
    <>
      <h1 onClick={incr}>{count}</h1> <br />
    </>
  );
}

export default App;
```

### compare with redux

- it supports multiple stores unlike redux.
- it's smaller than redux.
- there are no actions to dispatch
- option to reset the state to initial state.

### compare with zustand

- it's similar to zustand in many cases
- it has just a single function to get or set state.

## compare with mobx

- it treats state as immutable.
- its way smaller than mobx.
- it works with hooks unlike mobx.
- its faster than mobx.

### API

- const storeFn = x(object) returns a function with following methods :

  - storeFn(); // get the current state
  - storeFn(newStateOrFunction); // set the state
    or
  - storeFn.getState(); // get the current state
  - storeFn.setState(newStateOrFunction); // set the state

  - storeFn.reset(); // reset the state
  - storeFn.subscribe(fn); // subscribe to state changes

this function can be called with or without arguments.
if called with arguments, it will set the state and return the new state.
if called without arguments, it will return the current state.

- useX(storeFn) returns a react hook that returns the current state.

## Contributing

Contributions are always welcome! If you find a bug or want to add a feature, please open an issue or submit a pull request.
