### Simple and Efficient State Management - Just 0.3kb Gzipped

x-plus is a tiny, efficient library for effortless state management, perfect for React and beyond. At just 0.6kb gzipped, it delivers pure, efficient state handling without the bloat.

### How to use

lets create a store called countX using `x` function.

```typescript
import { x } from "x-plus";

const countX = x({ count: 0 });
```

`getState` to get the current state.

```typescript
countX.getState(); // { count: 0 }
```

`setState` to set the state to new value.

```typescript
countX.setState({ count: 1 });
```

In react component you can use **useX** hook to get the state and setState functions similar to **useState** hook.

```typescript
const [count, setCount] = useX(countX);
```

`reset` to reset the state to initial state.

```typescript
countX.reset();
```

`subscribe` to get notified when state is changed.

```typescript
const unsub = countX.subscribe((state) => {
  console.log(state);
});
unsub(); // you can unsubscribe from state changes.
```

### update with immer-lite

using [`immer-lite`](https://npmjs.com/package/immer-lite) you can also update the state directly using `update` function. you can see in this example that we are not returning new state but updating the state directly.
for this you need to install `immer-lite` as a dependency.

```bash
npm install immer-lite
```

```typescript
countX.update((state) => {
  state.count++;
});
```

### [stackblitz example](https://stackblitz.com/edit/vitejs-vite-aj3kdd?file=src%2Fcreate.ts,src%2FApp.tsx&terminal=dev)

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

### How is it different from other state management libraries?

- it's very small.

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
