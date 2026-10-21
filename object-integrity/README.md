# Object Integrity

Edition: **ES5**

## What is this feature?

Compare extensibility, sealing, and shallow freezing.

## Basic syntax

```js
console.log(Object.isExtensible(Object.preventExtensions({})));
```

## How it works

- **prevent extensions:** prevent extensions.
- **existing write:** existing write.
- **seal:** seal.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-prevent-extensions.js](01-prevent-extensions.js) | Easy | prevent extensions |
| 02 | [02-existing-write.js](02-existing-write.js) | Easy | existing write |
| 03 | [03-seal.js](03-seal.js) | Easy | seal |
| 04 | [04-sealed-write.js](04-sealed-write.js) | Medium | sealed write |
| 05 | [05-freeze.js](05-freeze.js) | Medium | freeze |
| 06 | [06-strict-write-failure.js](06-strict-write-failure.js) | Medium | strict write failure |
| 07 | [07-shallow.js](07-shallow.js) | Hard | shallow |
| 08 | [08-implications.js](08-implications.js) | Hard | implications |
| 09 | [09-empty-object.js](09-empty-object.js) | Hard | empty object |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | config |

## Run a program

From the repository root:

```sh
node object-integrity/01-prevent-extensions.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Compare extensibility, sealing, and shallow freezing.

**What is the smallest example?** See Program 01, which demonstrates prevent extensions.

**Which edge case should I study?** Program 07 demonstrates shallow. shallow.

**How can it be used in a workflow?** Program 10 demonstrates config.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** sealed write. Expected output: "2".

**What does Program 05 demonstrate?** freeze. Expected output: "true".

**What does Program 06 demonstrate?** strict write failure. Expected output: "TypeError".

**What does Program 08 demonstrate?** implications. Expected output: "false true true".

**What does Program 09 demonstrate?** empty object. Expected output: "true true".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
