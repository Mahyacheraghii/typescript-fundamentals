# JavaScript vs. TypeScript

JavaScript is **dynamically typed**, which means variable types are
determined at runtime. This flexibility can sometimes lead to unexpected
results that we only discover when our code runs.

``` js
function test() {}

const result = test + 2;
console.log(result); // Unexpected result, but no type error!
```

JavaScript allows this operation, even though it probably isn't what we
intended.

In statically typed languages like TypeScript, we can catch many
type-related errors during development, before running our code.

## Why use TypeScript?

-   **Fewer runtime errors:** We can catch many mistakes earlier through
    compile-time type checking.
-   **Better code understanding:** Explicit types make it easier to
    understand what kind of data we're working with.
-   **Better maintainability:** It's easier to work with large codebases
    when types and expected values are clear.
-   **Better IDE support:** We get autocomplete, type hints, and more
    helpful error messages.
-   **Faster development:** Catching mistakes early can save time when
    debugging.

This is why TypeScript is especially useful in large projects.

**Important:** TypeScript catches many type-related mistakes, but it
doesn't prevent every runtime error.
