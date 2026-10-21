# Public and Private Class Fields

Edition: **ES2022**

## What is this feature?

Declare instance/static fields, private methods/accessors, initialization blocks, and brand checks.

## Basic syntax

```js
class Counter { value=1; } console.log(new Counter().value);
```

## How it works

- **public field:** public field.
- **static field:** static field.
- **private field:** private field.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-public-field.js](01-public-field.js) | Easy | public field |
| 02 | [02-static-field.js](02-static-field.js) | Easy | static field |
| 03 | [03-private-field.js](03-private-field.js) | Easy | private field |
| 04 | [04-private-static.js](04-private-static.js) | Medium | private static |
| 05 | [05-private-method.js](05-private-method.js) | Medium | private method |
| 06 | [06-private-accessors.js](06-private-accessors.js) | Medium | private accessors |
| 07 | [07-static-block.js](07-static-block.js) | Hard | static block |
| 08 | [08-brand-check.js](08-brand-check.js) | Hard | brand check |
| 09 | [09-private-static-method-accessor.js](09-private-static-method-accessor.js) | Hard | private static method accessor |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | bound field callback |

## Run a program

From the repository root:

```sh
node class-fields/01-public-field.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Declare instance/static fields, private methods/accessors, initialization blocks, and brand checks.

**What is the smallest example?** See Program 01, which demonstrates public field.

**Which edge case should I study?** Program 07 demonstrates static block. static block.

**How can it be used in a workflow?** Program 10 demonstrates bound field callback.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** private static. Expected output: "9".

**What does Program 05 demonstrate?** private method. Expected output: "8".

**What does Program 06 demonstrate?** private accessors. Expected output: "5".

**What does Program 08 demonstrate?** brand check. Expected output: "true false".

**What does Program 09 demonstrate?** private static method accessor. Expected output: "6".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
