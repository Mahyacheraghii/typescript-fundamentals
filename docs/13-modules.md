# Modules

We use **modules** to organize our code into separate files, making it easier to maintain and locate different parts of the project.

## Import and Export

To use code from one file in another, we need to export it from the original file and import it where we need it.

### 1. Named Exports

We can export individual functions, classes, variables, types, and interfaces.

```ts
export function add(x: number, y: number): number {
  return x + y;
}
```

We can also export multiple items together:

```ts
function add(x: number, y: number): number {
  return x + y;
}

function sub(x: number, y: number): number {
  return x - y;
}

export { add, sub };
```

**Importing:**

```ts
import { add, sub } from "./src";
```

We must use the original names when importing, unless we use an alias.

**Using aliases:**

```ts
import { add as add1 } from "./src1";
import { add } from "./src2";
```

### 2. Default Export

A module can have only **one default export**.

```ts
function test() {
  console.log("Hello");
}

export default test;
```

When importing a default export, we can choose any name we want.

```ts
import myFunction from "./src";

myFunction();
```

We can also combine default and named imports:

```ts
import myFunction, { add, sub } from "./src";
```

# Namespaces

Namespaces let us organize related code into named blocks within a file.

They're generally less recommended in modern TypeScript projects because modules are usually a better way to organize code.

```ts
namespace Utils {
  export class MyClass {}

  export function myFunc() {}

  export interface NewType {
    name: string;
  }
}
```

We can access exported members using the namespace name:

```ts
const person: Utils.NewType = {
  name: "Tim",
};

Utils.myFunc();
```

**Note:** Namespace members need the `export` keyword to be accessible from outside the namespace.

To use a namespace in another file, we need to make it available through the appropriate namespace/file setup. In modern projects, prefer modules with `import` and `export`.

# Organizing Types

It's common to keep shared types and interfaces in separate files.

For example:

```text
src/
  api/
    types.ts
  components/
    types.ts
  types.ts
```

For smaller projects, one shared `types.ts` file might be enough. For larger projects, it's often better to keep types close to the part of the application they belong to.
