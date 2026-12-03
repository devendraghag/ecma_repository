# Promise and Iterator Edge Cases

Edition: **ES2015–ES2025**

## What is this feature?

Make Promise job ordering, rejection behavior, and iterator cleanup visible in small deterministic programs.

## Basic syntax

```js
console.log("sync"); Promise.resolve().then(() => console.log("promise")); queueMicrotask(() => console.log("microtask")); console.log("end");
```

## How it works

- **microtask ordering:** microtask ordering.
- **promise self resolution:** promise self resolution.
- **empty race remains pending:** empty race remains pending.

## Important rules

- Run each example independently; its expected output is included in the file.
- These examples cover explicit demonstration gaps; they are not a conformance suite for every specification algorithm.
- Feature-detected examples can print a SKIP message on runtimes that do not implement the API.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-microtask-ordering.js](01-microtask-ordering.js) | Easy | microtask ordering |
| 02 | [02-promise-self-resolution.js](02-promise-self-resolution.js) | Easy | promise self resolution |
| 03 | [03-empty-race-remains-pending.js](03-empty-race-remains-pending.js) | Easy | empty race remains pending |
| 04 | [04-iterator-return-on-break.js](04-iterator-return-on-break.js) | Medium | iterator return on break |
| 05 | [05-iterator-helper-take.js](05-iterator-helper-take.js) | Medium | iterator helper take |
| 06 | [06-async-rejection-handling.js](06-async-rejection-handling.js) | Medium | async rejection handling |
| 07 | [07-thenable-assimilation.js](07-thenable-assimilation.js) | Hard | thenable assimilation |
| 08 | [08-all-settled-result-shapes.js](08-all-settled-result-shapes.js) | Hard | all settled result shapes |
| 09 | [09-generator-finally-cleanup.js](09-generator-finally-cleanup.js) | Hard | generator finally cleanup |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | iterator helper runtime guard |

## Run a program

From the repository root:

```sh
node promise-iterator-edge-gaps/01-microtask-ordering.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Specification

[ECMA-262](https://tc39.es/ecma262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript follows ECMAScript runtime semantics.
