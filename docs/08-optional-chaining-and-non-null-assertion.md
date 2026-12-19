# Optional Chaining and Non-Null Assertion

These operators help us deal with values that might be `null` or
`undefined`.

## Optional chaining (?.)

We use optional chaining when accessing properties that might not exist.

It checks whether the value before `?.` is `null` or `undefined`:

-   If it is `null` or `undefined`, the expression returns `undefined`.
-   Otherwise, it continues accessing the next property.

For example:

``` ts
const a = arr.pop()?.name;
```

`pop()` might return `undefined` if the array is empty. Instead of
causing an error when we try to access `.name`, optional chaining safely
returns `undefined`.

We can also use it multiple times:

``` ts
const birthdate = user?.profile?.birthdate;
```

If either `user` or `profile` is `null` or `undefined`, the whole
expression returns `undefined`.

**Important:** Optional chaining is a JavaScript feature, not just a
TypeScript feature.

## Non-null assertion (!)

The non-null assertion operator (`!`), also called the *bang operator*,
tells TypeScript to assume that a value isn't `null` or `undefined`.

For example, if TypeScript thinks `user` might be undefined, accessing
`user.name` can cause a type error. We can use `!` to tell TypeScript
that we're sure the value exists:

``` ts
const name = user!.name;
```

This suppresses the type error, but it doesn't actually check the value
at runtime. If `user` is undefined, the code will still crash.

## Optional chaining vs. non-null assertion

-   `?.` safely handles potentially missing values and returns
    `undefined` when necessary.
-   `!` tells TypeScript to ignore the possibility of a missing value.

So, `!` should be used carefully because it doesn't provide runtime
safety.
