# Iterator Protocol and Cleanup Gaps

Edition: **ES2015–ES2025**

## What is this feature?

Demonstrate iterator closing and errors, iterator helper cleanup, and the abstract Iterator base class when available.

## Basic syntax

```js
const source = { [Symbol.iterator]() { return { next() { return { value: 1, done: false }; }, return() { console.log("closed"); return { done: true }; } }; } }; for (const value of source) { console.log(value); break; }
```

## How it works

- **for of closes iterator:** for of closes iterator.
- **throw closes iterator:** throw closes iterator.
- **invalid iterator return:** invalid iterator return.

## Important rules

- Run each example independently; its expected output is included in the file.
- These examples cover explicit demonstration gaps; they are not a conformance suite for every specification algorithm.
- Feature-detected examples can print a SKIP message on runtimes that do not implement the API.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-for-of-closes-iterator.js](01-for-of-closes-iterator.js) | Easy | for of closes iterator |
| 02 | [02-throw-closes-iterator.js](02-throw-closes-iterator.js) | Easy | throw closes iterator |
| 03 | [03-invalid-iterator-return.js](03-invalid-iterator-return.js) | Easy | invalid iterator return |
| 04 | [04-iterator-subclass-availability.js](04-iterator-subclass-availability.js) | Medium | Iterator subclass availability |
| 05 | [05-iterator-subclass-example.js](05-iterator-subclass-example.js) | Medium | Iterator subclass example |
| 06 | [06-map-helper-cleanup.js](06-map-helper-cleanup.js) | Medium | map helper cleanup |
| 07 | [07-helper-callback-throw.js](07-helper-callback-throw.js) | Hard | helper callback throw |
| 08 | [08-throw-method-forwarding.js](08-throw-method-forwarding.js) | Hard | throw method forwarding |
| 09 | [09-return-method-result.js](09-return-method-result.js) | Hard | return method result |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | iterator helper take closes source |

## Run a program

From the repository root:

```sh
node iterator-protocol-gaps/01-for-of-closes-iterator.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Specification

[ECMA-262](https://tc39.es/ecma262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript follows ECMAScript runtime semantics.
