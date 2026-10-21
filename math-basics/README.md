# Math Basics

Edition: **ES1+**

## What is this feature?

Explore rounding, constants, logarithms, trigonometry, and random bounds.

## Basic syntax

```js
console.log(Math.floor(2.9), Math.ceil(2.1), Math.round(2.5));
```

## How it works

- **round:** round.
- **abs min:** abs min.
- **power root:** power root.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-round.js](01-round.js) | Easy | round |
| 02 | [02-abs-min.js](02-abs-min.js) | Easy | abs min |
| 03 | [03-power-root.js](03-power-root.js) | Easy | power root |
| 04 | [04-log-exp.js](04-log-exp.js) | Medium | log exp |
| 05 | [05-trigonometry.js](05-trigonometry.js) | Medium | trigonometry |
| 06 | [06-inverse-trig.js](06-inverse-trig.js) | Medium | inverse trig |
| 07 | [07-constants.js](07-constants.js) | Hard | constants |
| 08 | [08-empty-extrema.js](08-empty-extrema.js) | Hard | empty extrema |
| 09 | [09-random-range.js](09-random-range.js) | Hard | random range |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | round currency |

## Run a program

From the repository root:

```sh
node math-basics/01-round.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Explore rounding, constants, logarithms, trigonometry, and random bounds.

**What is the smallest example?** See Program 01, which demonstrates round.

**Which edge case should I study?** Program 07 demonstrates constants. constants.

**How can it be used in a workflow?** Program 10 demonstrates round currency.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** log exp. Expected output: "0 1".

**What does Program 05 demonstrate?** trigonometry. Expected output: "0 1 0".

**What does Program 06 demonstrate?** inverse trig. Expected output: "0 0 0 0".

**What does Program 08 demonstrate?** empty extrema. Expected output: "Infinity -Infinity".

**What does Program 09 demonstrate?** random range. Expected output: "true".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
