# AggregateError

Edition: **ES2021**

## What is this feature?

Construct and inspect multiple failures independently of Promise.any.

## Basic syntax

```js
const e=new AggregateError([new Error("A"),new Error("B")],"batch failed"); console.log(e.message,e.errors.length);
```

## How it works

- **construct:** construct.
- **name:** name.
- **Error subclass:** Error subclass.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-construct.js](01-construct.js) | Easy | construct |
| 02 | [02-name.js](02-name.js) | Easy | name |
| 03 | [03-error-subclass.js](03-error-subclass.js) | Easy | Error subclass |
| 04 | [04-messages.js](04-messages.js) | Medium | messages |
| 05 | [05-arbitrary-errors.js](05-arbitrary-errors.js) | Medium | arbitrary errors |
| 06 | [06-empty.js](06-empty.js) | Medium | empty |
| 07 | [07-iterable-input.js](07-iterable-input.js) | Hard | iterable input |
| 08 | [08-cause.js](08-cause.js) | Hard | cause |
| 09 | [09-catch.js](09-catch.js) | Hard | catch |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | validation collection |

## Run a program

From the repository root:

```sh
node aggregate-error/01-construct.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Construct and inspect multiple failures independently of Promise.any.

**What is the smallest example?** See Program 01, which demonstrates construct.

**Which edge case should I study?** Program 07 demonstrates iterable input. iterable input.

**How can it be used in a workflow?** Program 10 demonstrates validation collection.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** messages. Expected output: "A,B".

**What does Program 05 demonstrate?** arbitrary errors. Expected output: "A,42".

**What does Program 06 demonstrate?** empty. Expected output: "0".

**What does Program 08 demonstrate?** cause. Expected output: "root".

**What does Program 09 demonstrate?** catch. Expected output: "true bad".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
