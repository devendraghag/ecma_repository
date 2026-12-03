# Class Initialization Edge Cases

Edition: **ES2015–ES2022**

## What is this feature?

Trace base and derived initialization order and observe private brand checks on the wrong receiver.

## Basic syntax

```js
const log = []; class Base { field = (log.push("base field"), 1); constructor() { log.push("base constructor"); } } new Base(); console.log(log.join(","));
```

## How it works

- **base initialization order:** base initialization order.
- **derived initialization order:** derived initialization order.
- **derived field does not call inherited setter:** derived field does not call inherited setter.

## Important rules

- Run each example independently; its expected output is included in the file.
- These examples cover explicit demonstration gaps; they are not a conformance suite for every specification algorithm.
- Feature-detected examples can print a SKIP message on runtimes that do not implement the API.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-base-initialization-order.js](01-base-initialization-order.js) | Easy | base initialization order |
| 02 | [02-derived-initialization-order.js](02-derived-initialization-order.js) | Easy | derived initialization order |
| 03 | [03-derived-field-does-not-call-inherited-setter.js](03-derived-field-does-not-call-inherited-setter.js) | Easy | derived field does not call inherited setter |
| 04 | [04-private-field-brand-check.js](04-private-field-brand-check.js) | Medium | private field brand check |
| 05 | [05-private-method-wrong-receiver.js](05-private-method-wrong-receiver.js) | Medium | private method wrong receiver |
| 06 | [06-private-accessor-wrong-receiver.js](06-private-accessor-wrong-receiver.js) | Medium | private accessor wrong receiver |
| 07 | [07-static-initialization-order.js](07-static-initialization-order.js) | Hard | static initialization order |
| 08 | [08-static-block-order.js](08-static-block-order.js) | Hard | static block order |
| 09 | [09-private-static-brand.js](09-private-static-brand.js) | Hard | private static brand |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | constructor and field workflow |

## Run a program

From the repository root:

```sh
node class-initialization-gaps/01-base-initialization-order.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Specification

[ECMA-262](https://tc39.es/ecma262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript follows ECMAScript runtime semantics.
