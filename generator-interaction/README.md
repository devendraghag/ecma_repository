# Generator Interaction

Edition: **ES2015**

## What is this feature?

Send values, delegate iteration, close generators, and inject errors.

## Basic syntax

```js
function* gen() { const n = yield "ready"; return n * 2; } const it = gen(); console.log(it.next().value, it.next(5).value);
```

## How it works

- **send value:** send value.
- **first argument ignored:** first argument ignored.
- **return closes:** return closes.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-send-value.js](01-send-value.js) | Easy | send value |
| 02 | [02-first-argument-ignored.js](02-first-argument-ignored.js) | Easy | first argument ignored |
| 03 | [03-return-closes.js](03-return-closes.js) | Easy | return closes |
| 04 | [04-throw-caught.js](04-throw-caught.js) | Medium | throw caught |
| 05 | [05-throw-uncaught.js](05-throw-uncaught.js) | Medium | throw uncaught |
| 06 | [06-delegate-array.js](06-delegate-array.js) | Medium | delegate array |
| 07 | [07-delegate-return.js](07-delegate-return.js) | Hard | delegate return |
| 08 | [08-finally-cleanup.js](08-finally-cleanup.js) | Hard | finally cleanup |
| 09 | [09-break-cleanup.js](09-break-cleanup.js) | Hard | break cleanup |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | paged delegation |

## Run a program

From the repository root:

```sh
node generator-interaction/01-send-value.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Send values, delegate iteration, close generators, and inject errors.

**What is the smallest example?** See Program 01, which demonstrates send value.

**Which edge case should I study?** Program 07 demonstrates delegate return. delegate return.

**How can it be used in a workflow?** Program 10 demonstrates paged delegation.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** throw caught. Expected output: "bad".

**What does Program 05 demonstrate?** throw uncaught. Expected output: "bad".

**What does Program 06 demonstrate?** delegate array. Expected output: "1,2".

**What does Program 08 demonstrate?** finally cleanup. Expected output: "cleanup".

**What does Program 09 demonstrate?** break cleanup. Expected output: "1\nclosed".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
