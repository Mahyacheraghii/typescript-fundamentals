# Any, Unknown, and Type Assertions

## Any

The `any` type allows us to work with values without TypeScript checking
their types. It basically tells the TypeScript compiler to ignore type
checking for that variable.

``` ts
let x: any = 1;

x.length; // No error
x();      // No error
```

Even though these operations might be invalid at runtime, TypeScript
won't warn us.

We can use `any` when we're dealing with situations where we don't know
the type of a value. However, using it too much defeats the purpose of
TypeScript because we lose type safety.

## Unknown

`unknown` is a type-safe alternative to `any`.

Unlike `any`, it doesn't allow us to perform operations on a value
without checking its type first:

``` ts
let x: unknown = 1;

x + 1; // Error
```

Even though we assigned a number to `x`, TypeScript still treats it as
`unknown`.

We need to check its type before performing an operation:

``` ts
if (typeof x === "number") {
  const result = x + 1;
}
```

This works because TypeScript can narrow the type of `x` to `number`
inside the `if` block.

## Type assertions

Sometimes, we know more about a value's type than TypeScript does. In
these situations, we can use **type assertions** to tell TypeScript how
to treat that value.

``` ts
let x: unknown = 1;

const result = (x as number) + 1;
```

Here, we're telling TypeScript to treat `x` as a number.

We can also use assertions with more complex types:

``` ts
const result = (x as number[][])[0][1];
```

However, we need to be careful! Type assertions don't change the actual
value or check its type at runtime. They only affect how TypeScript
treats the value during type checking.

If `x` isn't actually a two-dimensional array, our code might crash at
runtime. That's why it's generally safer to perform proper type checks
whenever possible.
