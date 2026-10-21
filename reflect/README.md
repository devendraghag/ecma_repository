# Reflect

Edition: **ES2015**

## What is this feature?

Use explicit reflection operations with predictable return values.

## Basic syntax

```js
console.log(Reflect.get({ a: 1 }, "a"));
```

## How it works

- **get:** get.
- **set:** set.
- **has:** has.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-get.js](01-get.js) | Easy | get |
| 02 | [02-set.js](02-set.js) | Easy | set |
| 03 | [03-has.js](03-has.js) | Easy | has |
| 04 | [04-delete.js](04-delete.js) | Medium | delete |
| 05 | [05-own-keys.js](05-own-keys.js) | Medium | own keys |
| 06 | [06-descriptor.js](06-descriptor.js) | Medium | descriptor |
| 07 | [07-prototype.js](07-prototype.js) | Hard | prototype |
| 08 | [08-extensibility.js](08-extensibility.js) | Hard | extensibility |
| 09 | [09-apply.js](09-apply.js) | Hard | apply |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | construct |

## Run a program

From the repository root:

```sh
node reflect/01-get.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Use explicit reflection operations with predictable return values.

**What is the smallest example?** See Program 01, which demonstrates get.

**Which edge case should I study?** Program 07 demonstrates prototype. prototype.

**How can it be used in a workflow?** Program 10 demonstrates construct.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** delete. Expected output: "true".

**What does Program 05 demonstrate?** own keys. Expected output: "2".

**What does Program 06 demonstrate?** descriptor. Expected output: "true 7".

**What does Program 08 demonstrate?** extensibility. Expected output: "true false false".

**What does Program 09 demonstrate?** apply. Expected output: "15".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
