# x-plus

### Easy State Management

**x-plus** is a library that makes the state management easy for react. it offers a custom hook called **useX** that takes a class as prop and returns an object whose properties are **state** , **set**. **state** is an instance to class thats passed. and **set** takes a function (usually a method of the **state**) that changes the state.

### Installation

To install x-plus, run:

```sh
npm install x-plus
```

### Playground

https://stackblitz.com/edit/vitejs-vite-yecopw?file=src%2FApp.tsx&terminal=dev

With Devtools enabled :
https://stackblitz.com/edit/vitejs-vite-og4cza?file=src%2FApp.tsx&terminal=dev

### Usage

```typescript
import { useX } from "x-plus";
import { useEffect } from "react";

class Counter {
  count = 0;
  address = {
    home: {
      street: "Test street",
      country: "Test Country",
      state: "Test State",
    },
  };
  incr() {
    this.count++;
  }
  setStreet(val: string) {
    this.address.home.street = val;
  }
}

function App() {
  const { count, incr, address, setStreet } = useX(Counter);
  useEffect(() => {
    console.log("count changed");
  }, [count]);
  useEffect(() => {
    console.log("address changed");
  }, [address]);
  return (
    <>
      <div> {count}</div>
      <button onClick={incr}>Click to increment</button>
      <br />
      <input
        type="text"
        value={address.home.street}
        onChange={(e) => setStreet(e.currentTarget.value)}
      />
    </>
  );
}

export default App;
```

## Contributing

Contributions are always welcome! If you find a bug or want to add a feature, please open an issue or submit a pull request.
