# Object is

Edition: **ES2015**

## What is this feature?

Compare SameValue equality with strict equality.

## Basic syntax

```js
console.log(Object.is(1, 1));
```

## How it works

- **same number:** same number.
- **different types:** different types.
- **NaN:** NaN.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-same-number.js](01-same-number.js) | Easy | same number |
| 02 | [02-different-types.js](02-different-types.js) | Easy | different types |
| 03 | [03-nan.js](03-nan.js) | Easy | NaN |
| 04 | [04-negative-zero.js](04-negative-zero.js) | Medium | negative zero |
| 05 | [05-null.js](05-null.js) | Medium | null |
| 06 | [06-undefined.js](06-undefined.js) | Medium | undefined |
| 07 | [07-same-object.js](07-same-object.js) | Hard | same object |
| 08 | [08-different-objects.js](08-different-objects.js) | Hard | different objects |
| 09 | [09-symbols.js](09-symbols.js) | Hard | symbols |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | change detection |

## Run a program

From the repository root:

```sh
node object-is/01-same-number.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Compare SameValue equality with strict equality.

**What is the smallest example?** See Program 01, which demonstrates same number.

**Which edge case should I study?** Program 07 demonstrates same object. same object.

**How can it be used in a workflow?** Program 10 demonstrates change detection.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** negative zero. Expected output: "false".

**What does Program 05 demonstrate?** null. Expected output: "true".

**What does Program 06 demonstrate?** undefined. Expected output: "true".

**What does Program 08 demonstrate?** different objects. Expected output: "false".

**What does Program 09 demonstrate?** symbols. Expected output: "true false".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
