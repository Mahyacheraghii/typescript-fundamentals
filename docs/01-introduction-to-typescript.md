# Introduction to TypeScript

TypeScript (TS) was developed by Microsoft as a **superset of
JavaScript**. Most valid JavaScript syntax and functionality are also
valid in TypeScript, but TS adds static type checking.

TypeScript is **statically typed**, meaning types are checked during
development and compilation rather than waiting until runtime.

## How TypeScript works

1.  We write code in TypeScript.
2.  TypeScript checks it for type-related errors.
3.  The TypeScript compiler converts it into JavaScript.
4.  The JavaScript code is executed by the JavaScript runtime.

Browsers don't execute TypeScript directly; they execute JavaScript.
TypeScript types are removed during compilation, so they don't exist at
runtime.

When JavaScript runs in Chrome, the V8 engine parses the code and builds
an Abstract Syntax Tree (AST). It then uses an interpreter and a
Just-In-Time (JIT) compiler to execute and optimize the code.
