# Function Types

## 1. Function Parameters & Return Types

We should specify the types of function parameters to make our code safer and easier to maintain.

```ts
function add(x: number, y: number): number {
  return x + y;
}
```

We don't have to specify the return type because TypeScript can infer it automatically.

If we want to return different types, we can use a union:

```ts
function add(x: number, y: number): number | string {
  if (x === 0) return "invalid";
  return x + y;
}
```

## 2. Optional & Default Parameters

We use `?` to make a parameter optional.

```ts
function makeName(first: string, last: string, middle?: string) {
  if (middle) return `${first} ${middle} ${last}`;
  return `${first} ${last}`;
}
```

We can also assign default values:

```ts
function makeName(first: string, last: string = "Cheraghi") {
  return `${first} ${last}`;
}
```

If no value is provided for `last`, TypeScript uses the default value.

## 3. Function Types

We can define the type of a function when passing it as an argument.

```ts
function callFunc(
  func: (f: string, l: string, m?: string) => string,
  param1: string,
  param2: string,
) {
  return func(param1, param2);
}
```

Here, `func` accepts two required strings, one optional string, and returns a string.

## 4. Passing Functions as Arguments

We can pass an array of functions to another function:

```ts
function mul(a: number, b: number): number {
  return a * b;
}

function div(a: number, b: number): number {
  return a / b;
}

function applyFunc(
  funcs: ((a: number, b: number) => number)[],
  values: [number, number][],
): number[] {
  const results: number[] = [];

  for (let i = 0; i < funcs.length; i++) {
    const func = funcs[i];
    const args = values[i];

    if (func && args) {
      results.push(func(args[0], args[1]));
    }
  }

  return results;
}
```

- `((a: number, b: number) => number)[]`: An array of functions that accept two numbers and return a number.
- `[number, number][]`: An array of tuples containing two numbers.
- `number[]`: An array of numbers.

## 5. Rest Parameters (...args)

We use rest parameters when we don't know how many arguments a function will receive. They collect all arguments into an array.

```ts
function sum(...numbers: number[]): number {
  return numbers.reduce((total, num) => total + num, 0);
}
```

Now we can pass as many numbers as we want:

```ts
sum(1, 2, 3);
sum(1, 2, 3, 4, 5);
```

## 6. Function Overloads

Function overloads allow us to define multiple call signatures for the same function.

First, we define all valid ways to call the function, then write one implementation that handles them.

```ts
function getItemLength(name: string): number;
function getItemLength(names: string[]): number;

function getItemLength(nameOrNames: unknown): number {
  if (typeof nameOrNames === "string") {
    return nameOrNames.length;
  }

  if (Array.isArray(nameOrNames)) {
    return nameOrNames.length;
  }

  return 0;
}
```

Now the function accepts either a string or an array of strings.

**Note:** Only the overload signatures are visible to callers, not the implementation signature.

Overloads are useful when different input types require different behavior or return types.
