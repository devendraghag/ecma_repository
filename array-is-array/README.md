# Array isArray

Edition: **ES5**

## What is this feature?

Distinguish actual arrays from array-like objects and typed arrays.

## Basic syntax

```js
console.log(Array.isArray([1]));
```

## How it works

- **array:** array.
- **empty:** empty.
- **object:** object.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-array.js](01-array.js) | Easy | array |
| 02 | [02-empty.js](02-empty.js) | Easy | empty |
| 03 | [03-object.js](03-object.js) | Easy | object |
| 04 | [04-array-like.js](04-array-like.js) | Medium | array like |
| 05 | [05-null.js](05-null.js) | Medium | null |
| 06 | [06-typed-array.js](06-typed-array.js) | Medium | typed array |
| 07 | [07-array-prototype.js](07-array-prototype.js) | Hard | array prototype |
| 08 | [08-fake-prototype.js](08-fake-prototype.js) | Hard | fake prototype |
| 09 | [09-proxy.js](09-proxy.js) | Hard | proxy |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | payload |

## Run a program

From the repository root:

```sh
node array-is-array/01-array.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Distinguish actual arrays from array-like objects and typed arrays.

**What is the smallest example?** See Program 01, which demonstrates array.

**Which edge case should I study?** Program 07 demonstrates array prototype. array prototype.

**How can it be used in a workflow?** Program 10 demonstrates payload.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** array like. Expected output: "false".

**What does Program 05 demonstrate?** null. Expected output: "false".

**What does Program 06 demonstrate?** typed array. Expected output: "false".

**What does Program 08 demonstrate?** fake prototype. Expected output: "false".

**What does Program 09 demonstrate?** proxy. Expected output: "true".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
