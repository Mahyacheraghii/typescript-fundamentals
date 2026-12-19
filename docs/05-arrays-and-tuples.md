# Arrays and Tuples

In JavaScript, an array can contain values of different types.
TypeScript checks the types of array elements and can prevent invalid
operations.

``` ts
const arr = [1, 2, 3, "hello"];

arr[0] + 1; // Error
```

TypeScript infers the array type as `(number | string)[]`, meaning it
can contain either numbers or strings.

Since an element could be a string, TypeScript doesn't allow us to
safely perform arithmetic on it without checking its type.

## Defining array types

We can explicitly define the type of values an array can contain:

``` ts
const arr: string[] = [];
```

For nested arrays:

``` ts
const arr: string[][] = [];
```

We can also define arrays that accept multiple types:

``` ts
const arr: (string | number)[] = [1, "hello"];
```

## Tuples

A **tuple** is an array with a defined structure, where each position
has a specific type.

``` ts
const coord: [number, number] = [1, 2];
```

Here, we've defined an array with exactly two elements, and both must be
numbers.

Tuples are useful because TypeScript provides type checking and type
hints for each position. For example, when we hover over `coord[1]` in
our IDE, it tells us that its type is `number`.

We can also create more complex tuples:

``` ts
const coords: [number, number[]][] = [
  [1, [1, 2]],
  [3, [3, 4]],
];
```

Each element is a tuple containing a number and an array of numbers.
