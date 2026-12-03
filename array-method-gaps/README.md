# Array and Typed Array Method Gaps

Edition: **ES5–ES2026**

## What is this feature?

Demonstrate the remaining Array string conversions and important TypedArray methods that were missing dedicated examples.

## Basic syntax

```js
console.log([1, 2, 3].toString());
```

## How it works

- **array string conversion:** array string conversion.
- **array locale conversion:** array locale conversion.
- **nested array conversion:** nested array conversion.

## Important rules

- Run each example independently; its expected output is included in the file.
- These examples cover explicit demonstration gaps; they are not a conformance suite for every specification algorithm.
- Feature-detected examples can print a SKIP message on runtimes that do not implement the API.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-array-string-conversion.js](01-array-string-conversion.js) | Easy | array string conversion |
| 02 | [02-array-locale-conversion.js](02-array-locale-conversion.js) | Easy | array locale conversion |
| 03 | [03-nested-array-conversion.js](03-nested-array-conversion.js) | Easy | nested array conversion |
| 04 | [04-typed-array-static-from.js](04-typed-array-static-from.js) | Medium | typed array static from |
| 05 | [05-typed-array-static-of.js](05-typed-array-static-of.js) | Medium | typed array static of |
| 06 | [06-typed-array-callback-methods.js](06-typed-array-callback-methods.js) | Medium | typed array callback methods |
| 07 | [07-typed-array-search-methods.js](07-typed-array-search-methods.js) | Hard | typed array search methods |
| 08 | [08-typed-array-reduce-right.js](08-typed-array-reduce-right.js) | Hard | typed array reduce right |
| 09 | [09-typed-array-copy-fill-and-iterators.js](09-typed-array-copy-fill-and-iterators.js) | Hard | typed array copy fill and iterators |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | typed array reverse and string conversion |

## Run a program

From the repository root:

```sh
node array-method-gaps/01-array-string-conversion.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Specification

[ECMA-262](https://tc39.es/ecma262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript follows ECMAScript runtime semantics.
