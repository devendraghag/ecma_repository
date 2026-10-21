# Number Behavior

Edition: **ES1+**

## What is this feature?

Explore floating-point precision, special values, safe limits, and integer cents.

## Basic syntax

```js
console.log(0.1 + 0.2 === 0.3);
```

## How it works

- **precision:** precision.
- **tolerance:** tolerance.
- **NaN:** NaN.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-precision.js](01-precision.js) | Easy | precision |
| 02 | [02-tolerance.js](02-tolerance.js) | Easy | tolerance |
| 03 | [03-nan.js](03-nan.js) | Easy | NaN |
| 04 | [04-infinity.js](04-infinity.js) | Medium | infinity |
| 05 | [05-negative-infinity.js](05-negative-infinity.js) | Medium | negative infinity |
| 06 | [06-negative-zero.js](06-negative-zero.js) | Medium | negative zero |
| 07 | [07-safe-bounds.js](07-safe-bounds.js) | Hard | safe bounds |
| 08 | [08-unsafe-arithmetic.js](08-unsafe-arithmetic.js) | Hard | unsafe arithmetic |
| 09 | [09-finite.js](09-finite.js) | Hard | finite |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | integer cents |

## Run a program

From the repository root:

```sh
node number-behavior/01-precision.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Explore floating-point precision, special values, safe limits, and integer cents.

**What is the smallest example?** See Program 01, which demonstrates precision.

**Which edge case should I study?** Program 07 demonstrates safe bounds. safe bounds.

**How can it be used in a workflow?** Program 10 demonstrates integer cents.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** infinity. Expected output: "Infinity".

**What does Program 05 demonstrate?** negative infinity. Expected output: "-Infinity".

**What does Program 06 demonstrate?** negative zero. Expected output: "false -Infinity".

**What does Program 08 demonstrate?** unsafe arithmetic. Expected output: "true".

**What does Program 09 demonstrate?** finite. Expected output: "true false".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
