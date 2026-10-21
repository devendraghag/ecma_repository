# Data Types

Edition: **ES1+**

## What is this feature?

Identify primitives, objects, functions, and wrapper objects.

## Basic syntax

```js
console.log(typeof "A");
```

## How it works

- **string:** string.
- **number:** number.
- **boolean:** boolean.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-string.js](01-string.js) | Easy | string |
| 02 | [02-number.js](02-number.js) | Easy | number |
| 03 | [03-boolean.js](03-boolean.js) | Easy | boolean |
| 04 | [04-undefined.js](04-undefined.js) | Medium | undefined |
| 05 | [05-null-quirk.js](05-null-quirk.js) | Medium | null quirk |
| 06 | [06-symbol.js](06-symbol.js) | Medium | symbol |
| 07 | [07-bigint.js](07-bigint.js) | Hard | bigint |
| 08 | [08-arrays.js](08-arrays.js) | Hard | arrays |
| 09 | [09-function.js](09-function.js) | Hard | function |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | wrapper |

## Run a program

From the repository root:

```sh
node data-types/01-string.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Identify primitives, objects, functions, and wrapper objects.

**What is the smallest example?** See Program 01, which demonstrates string.

**Which edge case should I study?** Program 07 demonstrates bigint. bigint.

**How can it be used in a workflow?** Program 10 demonstrates wrapper.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** undefined. Expected output: "undefined".

**What does Program 05 demonstrate?** null quirk. Expected output: "object true".

**What does Program 06 demonstrate?** symbol. Expected output: "symbol".

**What does Program 08 demonstrate?** arrays. Expected output: "object true".

**What does Program 09 demonstrate?** function. Expected output: "function".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
