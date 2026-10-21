# Operator Precedence

Edition: **ES1+**

## What is this feature?

Make evaluation order explicit with grouping.

## Basic syntax

```js
console.log(2 + 3 * 4);
```

## How it works

- **multiplication:** multiplication.
- **grouping:** grouping.
- **left associative:** left associative.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-multiplication.js](01-multiplication.js) | Easy | multiplication |
| 02 | [02-grouping.js](02-grouping.js) | Easy | grouping |
| 03 | [03-left-associative.js](03-left-associative.js) | Easy | left associative |
| 04 | [04-right-associative-power.js](04-right-associative-power.js) | Medium | right associative power |
| 05 | [05-negative-base.js](05-negative-base.js) | Medium | negative base |
| 06 | [06-logical.js](06-logical.js) | Medium | logical |
| 07 | [07-grouped-logical.js](07-grouped-logical.js) | Hard | grouped logical |
| 08 | [08-comparison.js](08-comparison.js) | Hard | comparison |
| 09 | [09-nullish-grouping.js](09-nullish-grouping.js) | Hard | nullish grouping |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | invoice |

## Run a program

From the repository root:

```sh
node operator-precedence/01-multiplication.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Make evaluation order explicit with grouping.

**What is the smallest example?** See Program 01, which demonstrates multiplication.

**Which edge case should I study?** Program 07 demonstrates grouped logical. grouped logical.

**How can it be used in a workflow?** Program 10 demonstrates invoice.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** right associative power. Expected output: "512".

**What does Program 05 demonstrate?** negative base. Expected output: "4 -4".

**What does Program 06 demonstrate?** logical. Expected output: "false".

**What does Program 08 demonstrate?** comparison. Expected output: "true".

**What does Program 09 demonstrate?** nullish grouping. Expected output: "5".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
