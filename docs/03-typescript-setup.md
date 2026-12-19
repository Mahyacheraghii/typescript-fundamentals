# Setting Up TypeScript

## Installing TypeScript

First, install TypeScript as a development dependency:

``` bash
npm install typescript --save-dev
```

We can access the TypeScript compiler using the `tsc` command.

Next, create a configuration file:

``` bash
npx tsc --init
```

This creates a `tsconfig.json` file, which contains the compiler
settings for our project.

## Compiling and running TypeScript

A common approach is to compile `.ts` files into JavaScript first:

``` bash
npx tsc
```

Then run the generated JavaScript file with Node.js:

``` bash
node test.js
```

We can automate these steps using an npm script in `package.json`:

``` json
{
  "scripts": {
    "dev": "tsc && node test.js"
  }
}
```

Now run:

``` bash
npm run dev
```

This first compiles the TypeScript code and then executes the generated
JavaScript file.

## Using Vite

Another option is **Vite**, a frontend build tool that provides a
convenient development environment and project templates.

You can find its documentation by searching for `Vite Getting Started`.

**Note:** Vite transpiles TypeScript during development, but it doesn't
perform full TypeScript type checking by default.
