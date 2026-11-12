# Dynamic Function Constructor Variants

Edition: **ES1+**

## What is this feature?

Construct ordinary, generator, async, and async-generator functions dynamically and observe their scope and execution behavior.

## Basic syntax

```js
const fn = new Function("a", "b", "return a + b"); console.log(fn(2, 3));
```

## How it works

- **ordinary Function constructor:** ordinary Function constructor.
- **global scope isolation:** global scope isolation.
- **GeneratorFunction constructor:** GeneratorFunction constructor.

## Important rules

- Run each example independently; its expected output is included in the file.
- These examples cover explicit demonstration gaps; they are not a conformance suite for every specification algorithm.
- Feature-detected examples can print a SKIP message on runtimes that do not implement the API.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-ordinary-function-constructor.js](01-ordinary-function-constructor.js) | Easy | ordinary Function constructor |
| 02 | [02-global-scope-isolation.js](02-global-scope-isolation.js) | Easy | global scope isolation |
| 03 | [03-generatorfunction-constructor.js](03-generatorfunction-constructor.js) | Easy | GeneratorFunction constructor |
| 04 | [04-asyncfunction-constructor.js](04-asyncfunction-constructor.js) | Medium | AsyncFunction constructor |
| 05 | [05-asyncgeneratorfunction-constructor.js](05-asyncgeneratorfunction-constructor.js) | Medium | AsyncGeneratorFunction constructor |
| 06 | [06-constructor-name.js](06-constructor-name.js) | Medium | constructor name |
| 07 | [07-constructor-syntax-error.js](07-constructor-syntax-error.js) | Hard | constructor syntax error |
| 08 | [08-constructor-strict-mode.js](08-constructor-strict-mode.js) | Hard | constructor strict mode |
| 09 | [09-constructor-parameters.js](09-constructor-parameters.js) | Hard | constructor parameters |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | generated predicate workflow |

## Run a program

From the repository root:

```sh
node function-constructor-gaps/01-ordinary-function-constructor.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Specification

[ECMA-262](https://tc39.es/ecma262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript follows ECMAScript runtime semantics.
