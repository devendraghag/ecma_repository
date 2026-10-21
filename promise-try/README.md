# Promise try

Edition: **ES2025**

## What is this feature?

Lift synchronous return values, throws, promises, and thenables into a promise.

## Basic syntax

```js
console.log(await Promise.try(()=>7));
```

## How it works

- **plain return:** plain return.
- **sync throw:** sync throw.
- **promise return:** promise return.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.
- These programs feature-detect the native API. Unsupported runtimes print a SKIP message; no polyfill is silently substituted.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-plain-return.js](01-plain-return.js) | Easy | plain return |
| 02 | [02-sync-throw.js](02-sync-throw.js) | Easy | sync throw |
| 03 | [03-promise-return.js](03-promise-return.js) | Easy | promise return |
| 04 | [04-arguments.js](04-arguments.js) | Medium | arguments |
| 05 | [05-synchronous-invocation.js](05-synchronous-invocation.js) | Medium | synchronous invocation |
| 06 | [06-async-result.js](06-async-result.js) | Medium | async result |
| 07 | [07-thenable.js](07-thenable.js) | Hard | thenable |
| 08 | [08-chaining.js](08-chaining.js) | Hard | chaining |
| 09 | [09-cleanup.js](09-cleanup.js) | Hard | cleanup |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | uniform validation |

## Run a program

From the repository root:

```sh
node promise-try/01-plain-return.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Lift synchronous return values, throws, promises, and thenables into a promise.

**What is the smallest example?** See Program 01, which demonstrates plain return.

**Which edge case should I study?** Program 07 demonstrates thenable. thenable.

**How can it be used in a workflow?** Program 10 demonstrates uniform validation.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** arguments. Expected output: "5".

**What does Program 05 demonstrate?** synchronous invocation. Expected output: "call,after".

**What does Program 06 demonstrate?** async result. Expected output: "ready".

**What does Program 08 demonstrate?** chaining. Expected output: "6".

**What does Program 09 demonstrate?** cleanup. Expected output: "7 false".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
