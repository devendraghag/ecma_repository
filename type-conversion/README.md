# Type Conversion

Edition: **ES1+**

## What is this feature?

Compare explicit conversion and implicit operator coercion.

## Basic syntax

```js
console.log(Number("42"));
```

## How it works

- **number:** number.
- **invalid:** invalid.
- **empty:** empty.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-number.js](01-number.js) | Easy | number |
| 02 | [02-invalid.js](02-invalid.js) | Easy | invalid |
| 03 | [03-empty.js](03-empty.js) | Easy | empty |
| 04 | [04-nullish.js](04-nullish.js) | Medium | nullish |
| 05 | [05-boolean.js](05-boolean.js) | Medium | boolean |
| 06 | [06-string.js](06-string.js) | Medium | string |
| 07 | [07-addition.js](07-addition.js) | Hard | addition |
| 08 | [08-subtraction.js](08-subtraction.js) | Hard | subtraction |
| 09 | [09-object-conversion.js](09-object-conversion.js) | Hard | object conversion |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | validated input |

## Run a program

From the repository root:

```sh
node type-conversion/01-number.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Compare explicit conversion and implicit operator coercion.

**What is the smallest example?** See Program 01, which demonstrates number.

**Which edge case should I study?** Program 07 demonstrates addition. addition.

**How can it be used in a workflow?** Program 10 demonstrates validated input.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** nullish. Expected output: "0 true".

**What does Program 05 demonstrate?** boolean. Expected output: "false true".

**What does Program 06 demonstrate?** string. Expected output: "null undefined".

**What does Program 08 demonstrate?** subtraction. Expected output: "3".

**What does Program 09 demonstrate?** object conversion. Expected output: "10".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
