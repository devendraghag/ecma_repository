# Property Descriptors

Edition: **ES5**

## What is this feature?

Control writable, enumerable, configurable, and accessor attributes.

## Basic syntax

```js
const x = Object.defineProperty({}, "id", { value: 7 }); console.log(x.id);
```

## How it works

- **define:** define.
- **defaults:** defaults.
- **writable:** writable.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-define.js](01-define.js) | Easy | define |
| 02 | [02-defaults.js](02-defaults.js) | Easy | defaults |
| 03 | [03-writable.js](03-writable.js) | Easy | writable |
| 04 | [04-enumerable.js](04-enumerable.js) | Medium | enumerable |
| 05 | [05-configurable.js](05-configurable.js) | Medium | configurable |
| 06 | [06-multiple.js](06-multiple.js) | Medium | multiple |
| 07 | [07-accessor.js](07-accessor.js) | Hard | accessor |
| 08 | [08-mixed-invalid.js](08-mixed-invalid.js) | Hard | mixed invalid |
| 09 | [09-fixed-redefinition.js](09-fixed-redefinition.js) | Hard | fixed redefinition |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | preserve accessor |

## Run a program

From the repository root:

```sh
node property-descriptors/01-define.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Control writable, enumerable, configurable, and accessor attributes.

**What is the smallest example?** See Program 01, which demonstrates define.

**Which edge case should I study?** Program 07 demonstrates accessor. accessor.

**How can it be used in a workflow?** Program 10 demonstrates preserve accessor.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** enumerable. Expected output: "id".

**What does Program 05 demonstrate?** configurable. Expected output: "true".

**What does Program 06 demonstrate?** multiple. Expected output: "3".

**What does Program 08 demonstrate?** mixed invalid. Expected output: "TypeError".

**What does Program 09 demonstrate?** fixed redefinition. Expected output: "TypeError".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
