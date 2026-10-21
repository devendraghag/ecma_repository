# JSON parse

Edition: **ES5**

## What is this feature?

Parse structured data and transform or delete values with a reviver.

## Basic syntax

```js
console.log(JSON.parse("{\"id\":1}").id);
```

## How it works

- **object:** object.
- **array:** array.
- **primitives:** primitives.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-object.js](01-object.js) | Easy | object |
| 02 | [02-array.js](02-array.js) | Easy | array |
| 03 | [03-primitives.js](03-primitives.js) | Easy | primitives |
| 04 | [04-syntax-error.js](04-syntax-error.js) | Medium | syntax error |
| 05 | [05-transform.js](05-transform.js) | Medium | transform |
| 06 | [06-delete.js](06-delete.js) | Medium | delete |
| 07 | [07-root.js](07-root.js) | Hard | root |
| 08 | [08-date.js](08-date.js) | Hard | date |
| 09 | [09-prototype-key.js](09-prototype-key.js) | Hard | prototype key |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | payload |

## Run a program

From the repository root:

```sh
node json-parse/01-object.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Parse structured data and transform or delete values with a reviver.

**What is the smallest example?** See Program 01, which demonstrates object.

**Which edge case should I study?** Program 07 demonstrates root. root.

**How can it be used in a workflow?** Program 10 demonstrates payload.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** syntax error. Expected output: "SyntaxError".

**What does Program 05 demonstrate?** transform. Expected output: "200".

**What does Program 06 demonstrate?** delete. Expected output: "{\"id\":1}".

**What does Program 08 demonstrate?** date. Expected output: "2026-01-01T00:00:00.000Z".

**What does Program 09 demonstrate?** prototype key. Expected output: "true true".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
