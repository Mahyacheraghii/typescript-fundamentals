# Interface

An **interface** defines the structure of an object by specifying its properties and methods. TypeScript uses it to check whether an object follows that structure.

We use interfaces when we want to describe the shape of an object.

```ts
interface Person {
  name: string;
  age: number;
  height?: number; // optional property
}

const person: Person = {
  name: "Tim",
  age: 23,
};
```

An object that implements an interface must have all its required properties. Optional properties can be left out.

Interfaces can also define methods:

```ts
interface Person {
  name: string;
  age: number;
  hello: () => void; // no parameters, no return value
}

const person: Person = {
  name: "Tim",
  age: 23,
  hello() {
    console.log(this.name + " says hi");
  },
};

person.hello();
```

## Extending Interfaces

We can extend an interface to reuse its properties and add new ones. An interface can also extend multiple interfaces.

```ts
interface Employee extends Person {
  employeeID: number;
}

interface Manager extends Employee {
  employees: Person[];
}
```

`Manager` now includes all properties from both `Employee` and `Person`, plus its own `employees` property.
