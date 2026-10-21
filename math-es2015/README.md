# Math ES2015 Additions

Edition: **ES2015**

## What is this feature?

Use integer arithmetic, precision conversion, logarithms, roots, and hyperbolic functions.

## Basic syntax

```js
console.log(Math.trunc(-2.9), Math.sign(-5), Math.sign(0));
```

## How it works

- **trunc sign:** trunc sign.
- **cbrt hypot:** cbrt hypot.
- **imul:** imul.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-trunc-sign.js](01-trunc-sign.js) | Easy | trunc sign |
| 02 | [02-cbrt-hypot.js](02-cbrt-hypot.js) | Easy | cbrt hypot |
| 03 | [03-imul.js](03-imul.js) | Easy | imul |
| 04 | [04-clz32.js](04-clz32.js) | Medium | clz32 |
| 05 | [05-fround.js](05-fround.js) | Medium | fround |
| 06 | [06-logarithms.js](06-logarithms.js) | Medium | logarithms |
| 07 | [07-expm1.js](07-expm1.js) | Hard | expm1 |
| 08 | [08-hyperbolic.js](08-hyperbolic.js) | Hard | hyperbolic |
| 09 | [09-inverse-hyperbolic.js](09-inverse-hyperbolic.js) | Hard | inverse hyperbolic |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | distance |

## Run a program

From the repository root:

```sh
node math-es2015/01-trunc-sign.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Use integer arithmetic, precision conversion, logarithms, roots, and hyperbolic functions.

**What is the smallest example?** See Program 01, which demonstrates trunc sign.

**Which edge case should I study?** Program 07 demonstrates expm1. expm1.

**How can it be used in a workflow?** Program 10 demonstrates distance.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** clz32. Expected output: "31 32".

**What does Program 05 demonstrate?** fround. Expected output: "1.5 false".

**What does Program 06 demonstrate?** logarithms. Expected output: "3 2 0".

**What does Program 08 demonstrate?** hyperbolic. Expected output: "0 1 0".

**What does Program 09 demonstrate?** inverse hyperbolic. Expected output: "0 0 0".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
