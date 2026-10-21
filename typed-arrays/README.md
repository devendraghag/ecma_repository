# Typed Arrays

Edition: **ES2015–ES2025**

## What is this feature?

Store numeric values in fixed-width binary views rather than ordinary arrays.

## Basic syntax

```js
console.log([...new Uint8Array([1, 2, 3])].join(","));
```

## How it works

- **creation:** creation.
- **width coercion:** width coercion.
- **signed:** signed.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-creation.js](01-creation.js) | Easy | creation |
| 02 | [02-width-coercion.js](02-width-coercion.js) | Easy | width coercion |
| 03 | [03-signed.js](03-signed.js) | Easy | signed |
| 04 | [04-clamped.js](04-clamped.js) | Medium | clamped |
| 05 | [05-float.js](05-float.js) | Medium | float |
| 06 | [06-bytes-per-element.js](06-bytes-per-element.js) | Medium | bytes per element |
| 07 | [07-set.js](07-set.js) | Hard | set |
| 08 | [08-subarray-shared.js](08-subarray-shared.js) | Hard | subarray shared |
| 09 | [09-slice-copied.js](09-slice-copied.js) | Hard | slice copied |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | numeric kinds |

## Run a program

From the repository root:

```sh
node typed-arrays/01-creation.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Store numeric values in fixed-width binary views rather than ordinary arrays.

**What is the smallest example?** See Program 01, which demonstrates creation.

**Which edge case should I study?** Program 07 demonstrates set. set.

**How can it be used in a workflow?** Program 10 demonstrates numeric kinds.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** clamped. Expected output: "0 255".

**What does Program 05 demonstrate?** float. Expected output: "1.5".

**What does Program 06 demonstrate?** bytes per element. Expected output: "2 6".

**What does Program 08 demonstrate?** subarray shared. Expected output: "1,9,3".

**What does Program 09 demonstrate?** slice copied. Expected output: "1 9".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
