# RegExp Unicode and Sticky Flags

Edition: **ES2015**

## What is this feature?

Use Unicode-aware matching, sticky positions, and flags inspection.

## Basic syntax

```js
console.log(/^.$/u.test("😀"));
```

## How it works

- **unicode code point:** unicode code point.
- **code unit contrast:** code unit contrast.
- **unicode escape:** unicode escape.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-unicode-code-point.js](01-unicode-code-point.js) | Easy | unicode code point |
| 02 | [02-code-unit-contrast.js](02-code-unit-contrast.js) | Easy | code unit contrast |
| 03 | [03-unicode-escape.js](03-unicode-escape.js) | Easy | unicode escape |
| 04 | [04-sticky-start.js](04-sticky-start.js) | Medium | sticky start |
| 05 | [05-sticky-position.js](05-sticky-position.js) | Medium | sticky position |
| 06 | [06-sticky-failure-reset.js](06-sticky-failure-reset.js) | Medium | sticky failure reset |
| 07 | [07-flags.js](07-flags.js) | Hard | flags |
| 08 | [08-boolean-properties.js](08-boolean-properties.js) | Hard | boolean properties |
| 09 | [09-constructor-copy.js](09-constructor-copy.js) | Hard | constructor copy |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | token scan |

## Run a program

From the repository root:

```sh
node regexp-unicode-sticky/01-unicode-code-point.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Use Unicode-aware matching, sticky positions, and flags inspection.

**What is the smallest example?** See Program 01, which demonstrates unicode code point.

**Which edge case should I study?** Program 07 demonstrates flags. flags.

**How can it be used in a workflow?** Program 10 demonstrates token scan.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** sticky start. Expected output: "false".

**What does Program 05 demonstrate?** sticky position. Expected output: "true 2".

**What does Program 06 demonstrate?** sticky failure reset. Expected output: "false 0".

**What does Program 08 demonstrate?** boolean properties. Expected output: "true true".

**What does Program 09 demonstrate?** constructor copy. Expected output: "i true".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
