# Iterator Helpers

Edition: **ES2025**

## What is this feature?

Build lazy synchronous pipelines and consume them with terminal iterator methods.

## Basic syntax

```js
console.log(Iterator.from([1,2,3]).map(n=>n*2).toArray().join(","));
```

## How it works

- **from map:** from map.
- **filter:** filter.
- **take:** take.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.
- These programs feature-detect the native API. Unsupported runtimes print a SKIP message; no polyfill is silently substituted.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-from-map.js](01-from-map.js) | Easy | from map |
| 02 | [02-filter.js](02-filter.js) | Easy | filter |
| 03 | [03-take.js](03-take.js) | Easy | take |
| 04 | [04-drop.js](04-drop.js) | Medium | drop |
| 05 | [05-flatmap.js](05-flatmap.js) | Medium | flatMap |
| 06 | [06-reduce.js](06-reduce.js) | Medium | reduce |
| 07 | [07-foreach.js](07-foreach.js) | Hard | forEach |
| 08 | [08-some-every-find.js](08-some-every-find.js) | Hard | some every find |
| 09 | [09-lazy-consumption.js](09-lazy-consumption.js) | Hard | lazy consumption |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | bounded pipeline |

## Run a program

From the repository root:

```sh
node iterator-helpers/01-from-map.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Build lazy synchronous pipelines and consume them with terminal iterator methods.

**What is the smallest example?** See Program 01, which demonstrates from map.

**Which edge case should I study?** Program 07 demonstrates forEach. forEach.

**How can it be used in a workflow?** Program 10 demonstrates bounded pipeline.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** drop. Expected output: "2,3".

**What does Program 05 demonstrate?** flatMap. Expected output: "1,10,2,20".

**What does Program 06 demonstrate?** reduce. Expected output: "6".

**What does Program 08 demonstrate?** some every find. Expected output: "true true 2".

**What does Program 09 demonstrate?** lazy consumption. Expected output: "0\n2 1".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
