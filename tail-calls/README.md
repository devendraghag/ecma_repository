# Tail Position and Iterative Alternatives

Edition: **ES2015**

## What is this feature?

Identify proper tail positions without assuming engine tail-call optimization.

## Basic syntax

```js
function next(n) { return n + 1; } function run(n) { "use strict"; return next(n); } console.log(run(2));
```

## How it works

- **tail return:** tail return.
- **non tail addition:** non tail addition.
- **tail accumulator:** tail accumulator.

## Important rules

- Proper tail calls are specified for eligible strict-mode calls, but many engines including Node/V8 do not implement that optimization.
- These small examples teach position; they do not claim stack elimination. Use iteration or a trampoline for deep workloads.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-tail-return.js](01-tail-return.js) | Easy | tail return |
| 02 | [02-non-tail-addition.js](02-non-tail-addition.js) | Easy | non tail addition |
| 03 | [03-tail-accumulator.js](03-tail-accumulator.js) | Easy | tail accumulator |
| 04 | [04-non-tail-recursion.js](04-non-tail-recursion.js) | Medium | non tail recursion |
| 05 | [05-iterative-equivalent.js](05-iterative-equivalent.js) | Medium | iterative equivalent |
| 06 | [06-base-case.js](06-base-case.js) | Medium | base case |
| 07 | [07-tail-conditional.js](07-tail-conditional.js) | Hard | tail conditional |
| 08 | [08-small-factorial-accumulator.js](08-small-factorial-accumulator.js) | Hard | small factorial accumulator |
| 09 | [09-trampoline.js](09-trampoline.js) | Hard | trampoline |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | bounded processing |

## Run a program

From the repository root:

```sh
node tail-calls/01-tail-return.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Identify proper tail positions without assuming engine tail-call optimization.

**What is the smallest example?** See Program 01, which demonstrates tail return.

**Which edge case should I study?** Program 07 demonstrates tail conditional. tail conditional.

**How can it be used in a workflow?** Program 10 demonstrates bounded processing.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** non tail recursion. Expected output: "15".

**What does Program 05 demonstrate?** iterative equivalent. Expected output: "15".

**What does Program 06 demonstrate?** base case. Expected output: "0".

**What does Program 08 demonstrate?** small factorial accumulator. Expected output: "120".

**What does Program 09 demonstrate?** trampoline. Expected output: "50005000".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
