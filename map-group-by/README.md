# Map groupBy

Edition: **ES2024**

## What is this feature?

Group iterable values using keys of any type, preserving key identity.

## Basic syntax

```js
const m=Map.groupBy([1,2,3],n=>n%2); console.log(m.get(1).join(","));
```

## How it works

- **parity:** parity.
- **object key:** object key.
- **identity:** identity.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.
- These programs feature-detect the native API. Unsupported runtimes print a SKIP message; no polyfill is silently substituted.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-parity.js](01-parity.js) | Easy | parity |
| 02 | [02-object-key.js](02-object-key.js) | Easy | object key |
| 03 | [03-identity.js](03-identity.js) | Easy | identity |
| 04 | [04-empty.js](04-empty.js) | Medium | empty |
| 05 | [05-number-key.js](05-number-key.js) | Medium | number key |
| 06 | [06-nan.js](06-nan.js) | Medium | NaN |
| 07 | [07-iterable.js](07-iterable.js) | Hard | iterable |
| 08 | [08-callback-index.js](08-callback-index.js) | Hard | callback index |
| 09 | [09-insertion-order.js](09-insertion-order.js) | Hard | insertion order |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | owner grouping |

## Run a program

From the repository root:

```sh
node map-group-by/01-parity.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Group iterable values using keys of any type, preserving key identity.

**What is the smallest example?** See Program 01, which demonstrates parity.

**Which edge case should I study?** Program 07 demonstrates iterable. iterable.

**How can it be used in a workflow?** Program 10 demonstrates owner grouping.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** empty. Expected output: "0".

**What does Program 05 demonstrate?** number key. Expected output: "true false".

**What does Program 06 demonstrate?** NaN. Expected output: "2".

**What does Program 08 demonstrate?** callback index. Expected output: "a,c".

**What does Program 09 demonstrate?** insertion order. Expected output: "1,0".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
