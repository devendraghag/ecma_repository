# Equality and Comparison

Edition: **ES1+**

## What is this feature?

Distinguish coercion, strict equality, reference identity, and ordering.

## Basic syntax

```js
console.log(5 == "5");
```

## How it works

- **loose:** loose.
- **strict:** strict.
- **nullish:** nullish.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-loose.js](01-loose.js) | Easy | loose |
| 02 | [02-strict.js](02-strict.js) | Easy | strict |
| 03 | [03-nullish.js](03-nullish.js) | Easy | nullish |
| 04 | [04-boolean.js](04-boolean.js) | Medium | boolean |
| 05 | [05-identity.js](05-identity.js) | Medium | identity |
| 06 | [06-arrays.js](06-arrays.js) | Medium | arrays |
| 07 | [07-nan.js](07-nan.js) | Hard | NaN |
| 08 | [08-zero.js](08-zero.js) | Hard | zero |
| 09 | [09-ordering.js](09-ordering.js) | Hard | ordering |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | normalized ID |

## Run a program

From the repository root:

```sh
node equality-comparison/01-loose.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Distinguish coercion, strict equality, reference identity, and ordering.

**What is the smallest example?** See Program 01, which demonstrates loose.

**Which edge case should I study?** Program 07 demonstrates NaN. NaN.

**How can it be used in a workflow?** Program 10 demonstrates normalized ID.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** boolean. Expected output: "true false".

**What does Program 05 demonstrate?** identity. Expected output: "false true".

**What does Program 06 demonstrate?** arrays. Expected output: "false".

**What does Program 08 demonstrate?** zero. Expected output: "true false".

**What does Program 09 demonstrate?** ordering. Expected output: "true false".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
