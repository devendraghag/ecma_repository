# Function apply

Edition: **ES3**

## What is this feature?

Pass an array-like argument list and an explicit receiver.

## Basic syntax

```js
function add(a, b) { return a + b; } console.log(add.apply(null, [2, 3]));
```

## How it works

- **array arguments:** array arguments.
- **receiver:** receiver.
- **maximum:** maximum.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-array-arguments.js](01-array-arguments.js) | Easy | array arguments |
| 02 | [02-receiver.js](02-receiver.js) | Easy | receiver |
| 03 | [03-maximum.js](03-maximum.js) | Easy | maximum |
| 04 | [04-array-like.js](04-array-like.js) | Medium | array like |
| 05 | [05-empty.js](05-empty.js) | Medium | empty |
| 06 | [06-null-list.js](06-null-list.js) | Medium | null list |
| 07 | [07-append.js](07-append.js) | Hard | append |
| 08 | [08-strict-receiver.js](08-strict-receiver.js) | Hard | strict receiver |
| 09 | [09-spread-comparison.js](09-spread-comparison.js) | Hard | spread comparison |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | invoice |

## Run a program

From the repository root:

```sh
node function-apply/01-array-arguments.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Pass an array-like argument list and an explicit receiver.

**What is the smallest example?** See Program 01, which demonstrates array arguments.

**Which edge case should I study?** Program 07 demonstrates append. append.

**How can it be used in a workflow?** Program 10 demonstrates invoice.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** array like. Expected output: "AB".

**What does Program 05 demonstrate?** empty. Expected output: "0".

**What does Program 06 demonstrate?** null list. Expected output: "0".

**What does Program 08 demonstrate?** strict receiver. Expected output: "undefined".

**What does Program 09 demonstrate?** spread comparison. Expected output: "true".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
