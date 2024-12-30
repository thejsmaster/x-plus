### Simple and Efficient State Management - Just 0.3kb Gzipped
x-plus provides two functions to manage state for your react application.
you can have as many stores as you want unlike redux. 

x - use it to create a store.
useX - use it to consume the state.

### Playground

[stackblitz example](https://stackblitz.com/edit/vitejs-vite-aj3kdd?file=src%2Fcreate.ts,src%2FApp.tsx&terminal=dev)

### example

```typescript
import { x, useX } from "x-plus";

const countX = x({ count: 0 });

function App() {
  const { count } = useX(countX);
  const incr = () => countX({ count: count + 1 });
  return (
    <>
      <h1 onClick={incr}>{count}</h1> <br />
    </>
  );
}

export default App;
```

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
