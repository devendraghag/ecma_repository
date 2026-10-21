# Async Generator Interaction

Edition: **ES2018**

## What is this feature?

Await generator results, send values, delegate async sequences, and close streams.

## Basic syntax

```js
async function* gen(){yield 1;} const it=gen(); const p=it.next(); console.log(p instanceof Promise,(await p).value);
```

## How it works

- **next promise:** next promise.
- **send:** send.
- **return:** return.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-next-promise.js](01-next-promise.js) | Easy | next promise |
| 02 | [02-send.js](02-send.js) | Easy | send |
| 03 | [03-return.js](03-return.js) | Easy | return |
| 04 | [04-throw-caught.js](04-throw-caught.js) | Medium | throw caught |
| 05 | [05-delegate-sync.js](05-delegate-sync.js) | Medium | delegate sync |
| 06 | [06-delegate-async.js](06-delegate-async.js) | Medium | delegate async |
| 07 | [07-await-yielded-promise.js](07-await-yielded-promise.js) | Hard | await yielded promise |
| 08 | [08-finally.js](08-finally.js) | Hard | finally |
| 09 | [09-break-closes.js](09-break-closes.js) | Hard | break closes |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | paged stream |

## Run a program

From the repository root:

```sh
node async-generator-interaction/01-next-promise.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Await generator results, send values, delegate async sequences, and close streams.

**What is the smallest example?** See Program 01, which demonstrates next promise.

**Which edge case should I study?** Program 07 demonstrates await yielded promise. await yielded promise.

**How can it be used in a workflow?** Program 10 demonstrates paged stream.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** throw caught. Expected output: "bad".

**What does Program 05 demonstrate?** delegate sync. Expected output: "1,2".

**What does Program 06 demonstrate?** delegate async. Expected output: "1,2".

**What does Program 08 demonstrate?** finally. Expected output: "closed".

**What does Program 09 demonstrate?** break closes. Expected output: "1\ncleanup".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
