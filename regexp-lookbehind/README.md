# RegExp Lookbehind

Edition: **ES2018**

## What is this feature?

Match based on preceding text without consuming that prefix.

## Basic syntax

```js
const pattern = new RegExp("(?<=USD )\\d+", ""); console.log(pattern.test("USD 42"));
```

## How it works

- **positive:** positive.
- **missing prefix:** missing prefix.
- **negative:** negative.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-positive.js](01-positive.js) | Easy | positive |
| 02 | [02-missing-prefix.js](02-missing-prefix.js) | Easy | missing prefix |
| 03 | [03-negative.js](03-negative.js) | Easy | negative |
| 04 | [04-negative-excluded.js](04-negative-excluded.js) | Medium | negative excluded |
| 05 | [05-word-prefix.js](05-word-prefix.js) | Medium | word prefix |
| 06 | [06-anchor-context.js](06-anchor-context.js) | Medium | anchor context |
| 07 | [07-case-insensitive.js](07-case-insensitive.js) | Hard | case insensitive |
| 08 | [08-alternate-prefix.js](08-alternate-prefix.js) | Hard | alternate prefix |
| 09 | [09-capture-preceding-digit.js](09-capture-preceding-digit.js) | Hard | capture preceding digit |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | price validation |

## Run a program

From the repository root:

```sh
node regexp-lookbehind/01-positive.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Match based on preceding text without consuming that prefix.

**What is the smallest example?** See Program 01, which demonstrates positive.

**Which edge case should I study?** Program 07 demonstrates case insensitive. case insensitive.

**How can it be used in a workflow?** Program 10 demonstrates price validation.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** negative excluded. Expected output: "false".

**What does Program 05 demonstrate?** word prefix. Expected output: "true".

**What does Program 06 demonstrate?** anchor context. Expected output: "true".

**What does Program 08 demonstrate?** alternate prefix. Expected output: "true".

**What does Program 09 demonstrate?** capture preceding digit. Expected output: "true".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
