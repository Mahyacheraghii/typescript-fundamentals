# Literal Types and Enums

## Literal types

A literal is an exact value written directly in our code, such as:

``` ts
23
true
"hello"
```

In TypeScript, we can use literal values as types.

For example:

``` ts
let direction: string;

direction = "south";
```

Here, `direction` can accept any string. But what if we only want to
allow four specific directions?

We can use a **union of string literal types**:

``` ts
let direction: "north" | "south" | "east" | "west";
```

Now, `direction` can only accept one of these four values:

``` ts
direction = "south"; // Valid
direction = "up";    // Error
```

This also gives us useful autocomplete suggestions in our IDE.

## Enums

An **enum** allows us to define a collection of named constants. We can
use enums to represent a set of related values in a more organized way.

TypeScript supports both numeric and string enums.

### Numeric enums

``` ts
enum Size {
  Small,
  Medium,
  Large,
}
```

By default, TypeScript assigns numeric values starting from zero:

-   `Small = 0`
-   `Medium = 1`
-   `Large = 2`

We can access these values like this:

``` ts
let size: Size = Size.Small;
```

We can also assign the values manually:

``` ts
enum Size {
  Small = 0,
  Medium = 5,
  Large = 10,
}
```

If we assign a value to the first member and leave the others undefined,
TypeScript automatically increments the following values:

``` ts
enum Size {
  Small = 100,
  Medium, // 101
  Large,  // 102
}
```

### String enums

We can also assign string values to enum members:

``` ts
enum Direction {
  Up = "UP",
  Down = "DOWN",
  Left = "LEFT",
  Right = "RIGHT",
}
```

Now, each enum member is associated with a string instead of a number.

Enums make it easier to work with predefined sets of values and keep our
code organized.
