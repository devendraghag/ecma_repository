# Array Index Searches

Edition: **ES5**

## What is this feature?

Search exact values forward and backward with strict equality.

## Basic syntax

```js
console.log([1, 2, 1].indexOf(1));
```

## How it works

- **first:** first.
- **last:** last.
- **missing:** missing.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-first.js](01-first.js) | Easy | first |
| 02 | [02-last.js](02-last.js) | Easy | last |
| 03 | [03-missing.js](03-missing.js) | Easy | missing |
| 04 | [04-start.js](04-start.js) | Medium | start |
| 05 | [05-negative-start.js](05-negative-start.js) | Medium | negative start |
| 06 | [06-backward-start.js](06-backward-start.js) | Medium | backward start |
| 07 | [07-types.js](07-types.js) | Hard | types |
| 08 | [08-nan.js](08-nan.js) | Hard | NaN |
| 09 | [09-identity.js](09-identity.js) | Hard | identity |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | safe delete |

## Run a program

From the repository root:

```sh
node array-index-of/01-first.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Search exact values forward and backward with strict equality.

**What is the smallest example?** See Program 01, which demonstrates first.

**Which edge case should I study?** Program 07 demonstrates types. types.

**How can it be used in a workflow?** Program 10 demonstrates safe delete.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** start. Expected output: "2".

**What does Program 05 demonstrate?** negative start. Expected output: "2".

**What does Program 06 demonstrate?** backward start. Expected output: "0".

**What does Program 08 demonstrate?** NaN. Expected output: "-1 true".

**What does Program 09 demonstrate?** identity. Expected output: "0 -1".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
