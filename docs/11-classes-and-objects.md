# Classes

By default, class properties and methods are `public`, meaning they can be accessed from outside the class.

## Access Modifiers

- `public`: Can be accessed from anywhere.
- `private`: Can only be accessed inside the class.
- `protected`: Can be accessed inside the class and its subclasses.

Using `private` helps protect an object's internal state and ensures it can only be changed through controlled methods.

```ts
class Person {
  private name: string;

  constructor(name: string) {
    this.name = name;
  }

  greet(): void {
    console.log(`Hello, my name is ${this.name}`);
  }

  getName(): string {
    return this.name;
  }

  setName(name: string): void {
    this.name = name; // We can add validation here
  }
}

const p1 = new Person("Tim");

p1.getName(); // works
p1.name; // error
```

`protected` works like `private`, but subclasses can also access the property.

```ts
class Person {
  protected name: string;

  constructor(name: string) {
    this.name = name;
  }
}

class Employee extends Person {
  callMe() {
    console.log(this.name); // works
  }
}
```

# Abstract Classes

An **abstract class** cannot be instantiated directly. It's designed to be used as a base class for other classes.

Abstract methods have no implementation in the base class. Subclasses must implement them.

```ts
abstract class Animal {
  abstract makeSound(duration: number): void;

  move(duration: number): void {
    console.log("moved...");
    this.makeSound(duration);
  }
}

// const animal = new Animal(); // error

class Dog extends Animal {
  makeSound(duration: number): void {
    console.log("woof woof");
  }
}

const dog = new Dog();
dog.move(10);
```

Abstract classes can contain both:

- Abstract methods that subclasses must implement.
- Regular methods with reusable functionality.

# Classes and Interfaces

Interfaces define what properties and methods an object must have, but they don't provide their implementation.

Classes use `implements` to follow an interface's structure. They don't `extend` interfaces.

```ts
interface Animal {
  speak(): void;
}
```

A class implementing an interface must provide all its required members. Interface members are public, so the implementing class must expose them publicly.

```ts
class Dog implements Animal {
  private name: string;
  private color: string;

  constructor(name: string, color: string) {
    this.name = name;
    this.color = color;
  }

  speak(): void {
    console.log("speaking...");
  }

  eat(): void {
    console.log("eating...");
  }
}

const dog: Animal = new Dog("Tim", "brown");

dog.speak(); // works
dog.eat(); // error: not part of Animal

const dog2 = new Dog("Tim", "brown");
dog2.eat(); // works
```

When we type a variable as `Animal`, TypeScript only lets us access members defined in the `Animal` interface.

We can also treat different classes as the same interface type:

```ts
const dog = new Dog("Tim", "brown");
const cat = new Cat("James", "black");

const animals: Animal[] = [dog, cat];
```

Both classes can be stored in the same array as long as they implement `Animal`.

# Interface vs Abstract Class

- **Interface:** Use it to define a structure without providing implementation.
- **Abstract class:** Use it when you want to define shared behavior that subclasses can reuse, along with methods they must implement.
- **Regular class:** Use it when you want a complete, reusable class that can be instantiated directly.

# Static Properties and Methods

The `static` keyword makes a property or method belong to the **class itself**, rather than individual instances.

```ts
class Dog {
  static instanceCount: number = 0;
  name: string;

  constructor(name: string) {
    this.name = name;
    Dog.instanceCount++;
  }
}

console.log(Dog.instanceCount); // access through the class
```

Static members are accessed using the class name, not an instance.

# Generics

Generics let us write reusable code that works with different types while keeping type safety.

We use `<T>` as a placeholder for a type.

## Generic Classes

```ts
class DataStorage<T> {
  items: T[] = [];

  addItem(item: T): void {
    this.items.push(item);
  }
}

const numberStore = new DataStorage<number>();
const stringStore = new DataStorage<string>();
```

Each instance can use a different type.

## Generic Functions

```ts
function getFirst<T>(items: T[]): T | undefined {
  return items[0];
}

getFirst<number>([1, 2, 3]);
getFirst<string>(["a", "b", "c"]);
```

TypeScript can usually infer the type, so explicitly passing `<number>` or `<string>` is optional.

## Generic Interfaces

```ts
interface Box<T> {
  value: T;
}

const numberBox: Box<number> = {
  value: 10,
};

const stringBox: Box<string> = {
  value: "Hello",
};
```

Generics can be used with **functions, classes, and interfaces** to create flexible, reusable, type-safe code.
