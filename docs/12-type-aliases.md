# Type Aliases

A **type alias** lets us create a custom name for a type. It makes complex types easier to read and reuse.

We can use it for primitive types, arrays, tuples, unions, and objects.

```ts
type Coordinate = [number, number];
type List = string[][];
type ID = string | number;

type Person = {
  name: string;
  age: number;
};
```

Both `type` and `interface` can describe object shapes. However, interfaces are often preferred for object structures, while type aliases are more flexible for unions, tuples, and other types.

# Union `|` and Intersection `&`

These operators help us combine types.

## Union (`|`)

A union means a value can be **one of several types**.

```ts
type StringOrNumber = string | number;

let id: StringOrNumber = 123;
id = "abc"; // also valid
```

## Intersection (`&`)

An intersection combines multiple types. The value must satisfy **all of them**.

```ts
interface BusinessPartner {
  name: string;
}

interface ContactDetails {
  email: string;
  phone: string;
}

type BusinessContact = BusinessPartner & ContactDetails;

const contact: BusinessContact = {
  name: "Tim",
  email: "tim@gmail.com",
  phone: "123456",
};
```

# Type Guards and Type Narrowing

**Type guards** check a value's type and help TypeScript narrow it down to a more specific type.

## `typeof`

Used mainly for primitive types.

```ts
function double(value: string | number) {
  if (typeof value === "number") {
    return value * 2;
  } else {
    return value + "!";
  }
}
```

`typeof` returns the type as a **string**, so we write:

```ts
typeof value === "number"; // correct
typeof value === number; // incorrect
```

## `instanceof`

Checks whether an object is an instance of a particular class.

```ts
if (animal instanceof Cat) {
  animal.meow();
}
```

## `in`

Checks whether an object has a particular property.

```ts
if ("age" in person) {
  console.log(person.age);
}
```

## Custom Type Guards

We can create our own type guard using a function that returns `value is Type`.

```ts
function isDog(pet: Dog | Cat): pet is Dog {
  return "bark" in pet;
}

if (isDog(animal)) {
  animal.bark();
}
```

If `isDog()` returns `true`, TypeScript knows that `animal` is a `Dog`.

# Discriminated Unions

A **discriminated union** uses a common property (usually a literal type) to distinguish between different types.

```ts
interface Warning {
  type: "warning";
  msg: string;
}

interface Info {
  type: "info";
  text: string;
}

interface Success {
  type: "success";
  message: string;
}

type Log = Warning | Info | Success;

function handleMsg(log: Log): void {
  switch (log.type) {
    case "warning":
      console.log(log.msg);
      break;
    case "info":
      console.log(log.text);
      break;
    case "success":
      console.log(log.message);
      break;
  }
}
```

TypeScript checks the `type` property and automatically knows which properties are available in each case.

# Utility Types

Utility types are built-in types that help us transform existing types. They usually take another type as a generic argument.

Let's use this interface for our examples:

```ts
interface Todo {
  id: number;
  title: string;
  completed: boolean;
}
```

## 1. Partial

Makes all properties optional.

```ts
const updateTodo: Partial<Todo> = {
  title: "Learn TypeScript",
};
```

Useful when updating only some properties of an object.

## 2. Readonly

Makes all properties read-only, so they cannot be reassigned after initialization.

```ts
const todo: Readonly<Todo> = {
  id: 1,
  title: "Study",
  completed: false,
};

todo.title = "Work"; // error
```

## 3. Record

Creates an object type with specific key and value types.

```ts
const fruits: Record<number, string> = {
  0: "banana",
  1: "apple",
  2: "orange",
};
```

Here, keys must be numbers and values must be strings.

Another example:

```ts
type UserRoles = Record<string, boolean>;

const roles: UserRoles = {
  admin: true,
  editor: false,
};
```

## 4. Pick

Creates a new type using only selected properties from an existing type.

```ts
type TodoPreview = Pick<Todo, "id" | "title">;

const preview: TodoPreview = {
  id: 1,
  title: "Study",
};
```

## 5. Omit

Creates a new type by excluding selected properties.

```ts
type NewTodo = Omit<Todo, "id">;

const newTodo: NewTodo = {
  title: "Learn TypeScript",
  completed: false,
};
```

`NewTodo` contains everything from `Todo` except `id`.
