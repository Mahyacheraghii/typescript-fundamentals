# Primitive Types

In TypeScript, we can explicitly define a variable's type using the
colon (`:`) symbol:

``` ts
let x: number = 2;
```

This is called **explicit typing** because we're specifying the type
ourselves.

## Type inference

We don't always need to specify a type. TypeScript can often figure it
out automatically based on the assigned value:

``` ts
let x = 2;
```

TypeScript infers that `x` is a number. If we later try to assign a
string, we'll get a type error:

``` ts
let x = 2;
x = "hello"; // Error
```

We can also define a type without initializing the variable:

``` ts
let x: number;
```

This is useful when we want to declare a variable now and assign its
value later.

## The seven primitive types

JavaScript has seven primitive types, and TypeScript supports them:

1.  `number`
2.  `string`
3.  `boolean`
4.  `null`
5.  `undefined`
6.  `symbol`
7.  `bigint`

### Number

The `number` type represents both integers and floating-point numbers:

``` ts
let age: number = 23;
let price: number = 12.5;
```

JavaScript doesn't have separate primitive types for integers and
floating-point numbers. Both use `number`.

Don't confuse `number` with `Number`: - `number` is the primitive type
we normally use. - `Number` is the built-in JavaScript wrapper object.

### String

We use `string` for textual values:

``` ts
let name: string = "Mahya";
let message: string = 'Hello';
let greeting: string = `Hello ${name}`;
```

### Boolean

The `boolean` type represents either `true` or `false`:

``` ts
let isActive: boolean = true;
```

### Null

We use `null` to explicitly represent the absence of a value:

``` ts
let result: null = null;
```

With strict null checking enabled, `null` is its own type. If we want a
variable to accept both a number and `null`, we can use a union type:

``` ts
let result: number | null = null;

result = 3;
result = null;
```

### Undefined

`undefined` usually represents a variable that has been declared but
hasn't been assigned a value yet.

With strict null checking enabled, we can't assign `undefined` to a
variable typed only as `number`:

``` ts
let result: number = undefined; // Error
```

To allow both values, use a union type:

``` ts
let result: number | undefined = undefined;

result = 2;
```

### Symbol and BigInt

`symbol` represents unique values, while `bigint` is used for integers
that are too large to be safely represented by the regular `number`
type:

``` ts
let id: symbol = Symbol("id");

let bigNumber: bigint = 12345678901234567890n;
```

## Void and Never

These aren't primitive types, but they're important when working with
functions.

### Void

We use `void` when a function doesn't return a meaningful value:

``` ts
function sayHello(): void {
  console.log("Hello!");
}
```

### Never

We use `never` when a function never reaches a normal return point. For
example, a function that always throws an error:

``` ts
function throwError(): never {
  throw new Error("Something went wrong!");
}
```

The difference is that `void` means a function doesn't return a value,
while `never` means it never completes normally.
