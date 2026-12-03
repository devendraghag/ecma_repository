# ECMAScript 2027 Finished Proposal Preview

Edition: **ES2027 draft**

## What is this feature?

Identify newly finished proposals that should be added to the course beyond its ES2026 baseline. Feature detection keeps examples safe on older runtimes.

## Basic syntax

```js
console.log(typeof Temporal === "object" ? "Temporal available" : "SKIP: Temporal unsupported");
```

## How it works

- **Temporal availability:** Temporal availability.
- **explicit resource management syntax:** explicit resource management syntax.
- **Atomics pause availability:** Atomics pause availability.

## Important rules

- Run each example independently; its expected output is included in the file.
- These examples cover explicit demonstration gaps; they are not a conformance suite for every specification algorithm.
- Feature-detected examples can print a SKIP message on runtimes that do not implement the API.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-temporal-availability.js](01-temporal-availability.js) | Easy | Temporal availability |
| 02 | [02-explicit-resource-management-syntax.js](02-explicit-resource-management-syntax.js) | Easy | explicit resource management syntax |
| 03 | [03-atomics-pause-availability.js](03-atomics-pause-availability.js) | Easy | Atomics pause availability |
| 04 | [04-iterator-chunking-availability.js](04-iterator-chunking-availability.js) | Medium | iterator chunking availability |
| 05 | [05-iterator-includes-availability.js](05-iterator-includes-availability.js) | Medium | iterator includes availability |
| 06 | [06-iterator-join-availability.js](06-iterator-join-availability.js) | Medium | iterator join availability |
| 07 | [07-joint-iteration-availability.js](07-joint-iteration-availability.js) | Hard | joint iteration availability |
| 08 | [08-upsert-availability.js](08-upsert-availability.js) | Hard | upsert availability |
| 09 | [09-stage-four-scope.js](09-stage-four-scope.js) | Hard | stage four scope |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | feature detection pattern |

## Run a program

From the repository root:

```sh
node es2027-preview/01-temporal-availability.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Specification

[ECMA-262](https://tc39.es/ecma262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript follows ECMAScript runtime semantics.
