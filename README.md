# x-plus (0.3kb gzipped)

### no nonsense. pure state management.

**x-plus** is a simple and the smallest state management library for react. **x** is used to create a store from an object. **useX** is used inside a component to consume that state.

### Usage

```typescript
import { x, useX } from "x-plus";

// create a store
const countX = x({ count: 0 });

// get the current state
// countX.getState()  {count:0}

// set the state
const incrCount = () => countX.setState((s) => ({ ...s, count: s.count + 1 }));

function App() {
  const { count } = useX(countX);
  
  useEffect(()=>{
    return countX.reset(); // reset the state on unmount if needed
  },[])
  return (
    <>
      <h1 onClick={incrCount}>{count}</h1> <br />
    </>
  );
}

export default App;
```

### Playground

https://stackblitz.com/edit/vitejs-vite-aj3kdd?file=src%2Fcreate.ts,src%2FApp.tsx&terminal=dev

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
