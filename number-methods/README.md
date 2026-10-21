# Number Methods

Edition: **ES2015**

## What is this feature?

Use noncoercive numeric predicates and Number parsing aliases.

## Basic syntax

```js
console.log(Number.isNaN(NaN), Number.isNaN("x"));
```

## How it works

- **isNaN:** isNaN.
- **isFinite:** isFinite.
- **isInteger:** isInteger.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-isnan.js](01-isnan.js) | Easy | isNaN |
| 02 | [02-isfinite.js](02-isfinite.js) | Easy | isFinite |
| 03 | [03-isinteger.js](03-isinteger.js) | Easy | isInteger |
| 04 | [04-safe-integer.js](04-safe-integer.js) | Medium | safe integer |
| 05 | [05-parseint.js](05-parseint.js) | Medium | parseInt |
| 06 | [06-parsefloat.js](06-parsefloat.js) | Medium | parseFloat |
| 07 | [07-epsilon.js](07-epsilon.js) | Hard | epsilon |
| 08 | [08-limits.js](08-limits.js) | Hard | limits |
| 09 | [09-nan-invalid-input.js](09-nan-invalid-input.js) | Hard | NaN invalid input |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | quantity validation |

## Run a program

From the repository root:

```sh
node number-methods/01-isnan.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Use noncoercive numeric predicates and Number parsing aliases.

**What is the smallest example?** See Program 01, which demonstrates isNaN.

**Which edge case should I study?** Program 07 demonstrates epsilon. epsilon.

**How can it be used in a workflow?** Program 10 demonstrates quantity validation.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** safe integer. Expected output: "true false".

**What does Program 05 demonstrate?** parseInt. Expected output: "255".

**What does Program 06 demonstrate?** parseFloat. Expected output: "12.5".

**What does Program 08 demonstrate?** limits. Expected output: "true".

**What does Program 09 demonstrate?** NaN invalid input. Expected output: "true".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
