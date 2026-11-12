# Language Semantics Edge Cases

Edition: **ES1+**

## What is this feature?

Demonstrate selected lexical grammar, binding, wrapper, operator, and statement details that need focused coverage.

## Basic syntax

```js
function read() { console.log(value); var value = 3; } const result = new Function("return\n 7")(); read(); console.log(result);
```

## How it works

- **var hoisting and return newline:** var hoisting and return newline.
- **duplicate lexical declaration:** duplicate lexical declaration.
- **strict non-simple parameters:** strict non-simple parameters.

## Important rules

- Run each example independently; its expected output is included in the file.
- These examples cover explicit demonstration gaps; they are not a conformance suite for every specification algorithm.
- Feature-detected examples can print a SKIP message on runtimes that do not implement the API.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-var-hoisting-and-return-newline.js](01-var-hoisting-and-return-newline.js) | Easy | var hoisting and return newline |
| 02 | [02-duplicate-lexical-declaration.js](02-duplicate-lexical-declaration.js) | Easy | duplicate lexical declaration |
| 03 | [03-strict-non-simple-parameters.js](03-strict-non-simple-parameters.js) | Easy | strict non-simple parameters |
| 04 | [04-boolean-wrapper-truthiness.js](04-boolean-wrapper-truthiness.js) | Medium | boolean wrapper truthiness |
| 05 | [05-not-equal-operators.js](05-not-equal-operators.js) | Medium | not equal operators |
| 06 | [06-compound-bitwise-assignments.js](06-compound-bitwise-assignments.js) | Medium | compound bitwise assignments |
| 07 | [07-escaped-identifier.js](07-escaped-identifier.js) | Hard | escaped identifier |
| 08 | [08-string-line-continuation.js](08-string-line-continuation.js) | Hard | string line continuation |
| 09 | [09-empty-statement-and-throw-newline.js](09-empty-statement-and-throw-newline.js) | Hard | empty statement and throw newline |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | debugger statement |

## Run a program

From the repository root:

```sh
node language-semantics-gaps/01-var-hoisting-and-return-newline.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Specification

[ECMA-262](https://tc39.es/ecma262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript follows ECMAScript runtime semantics.
