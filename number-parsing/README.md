# Number Parsing

Edition: **ES1+**

## What is this feature?

Compare prefix parsers, radix selection, and coercive global predicates.

## Basic syntax

```js
console.log(parseInt("42", 10));
```

## How it works

- **decimal:** decimal.
- **radix:** radix.
- **prefix:** prefix.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-decimal.js](01-decimal.js) | Easy | decimal |
| 02 | [02-radix.js](02-radix.js) | Easy | radix |
| 03 | [03-prefix.js](03-prefix.js) | Easy | prefix |
| 04 | [04-float.js](04-float.js) | Medium | float |
| 05 | [05-scientific.js](05-scientific.js) | Medium | scientific |
| 06 | [06-invalid.js](06-invalid.js) | Medium | invalid |
| 07 | [07-isnan-coercion.js](07-isnan-coercion.js) | Hard | isNaN coercion |
| 08 | [08-isfinite-coercion.js](08-isfinite-coercion.js) | Hard | isFinite coercion |
| 09 | [09-callback-radix.js](09-callback-radix.js) | Hard | callback radix |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | validated whole input |

## Run a program

From the repository root:

```sh
node number-parsing/01-decimal.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Compare prefix parsers, radix selection, and coercive global predicates.

**What is the smallest example?** See Program 01, which demonstrates decimal.

**Which edge case should I study?** Program 07 demonstrates isNaN coercion. isNaN coercion.

**How can it be used in a workflow?** Program 10 demonstrates validated whole input.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** float. Expected output: "12.5".

**What does Program 05 demonstrate?** scientific. Expected output: "150".

**What does Program 06 demonstrate?** invalid. Expected output: "true".

**What does Program 08 demonstrate?** isFinite coercion. Expected output: "true false".

**What does Program 09 demonstrate?** callback radix. Expected output: "10,10,10".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
