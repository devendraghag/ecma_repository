# Static Methods

Edition: **ES2015**

## What is this feature?

Attach factories and utilities to classes rather than instances.

## Basic syntax

```js
class Calc { static add(a, b) { return a + b; } } console.log(Calc.add(2, 3));
```

## How it works

- **static call:** static call.
- **not on instance:** not on instance.
- **factory:** factory.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-static-call.js](01-static-call.js) | Easy | static call |
| 02 | [02-not-on-instance.js](02-not-on-instance.js) | Easy | not on instance |
| 03 | [03-factory.js](03-factory.js) | Easy | factory |
| 04 | [04-inheritance.js](04-inheritance.js) | Medium | inheritance |
| 05 | [05-override.js](05-override.js) | Medium | override |
| 06 | [06-static-getter.js](06-static-getter.js) | Medium | static getter |
| 07 | [07-static-setter.js](07-static-setter.js) | Hard | static setter |
| 08 | [08-computed-static.js](08-computed-static.js) | Hard | computed static |
| 09 | [09-polymorphic-factory.js](09-polymorphic-factory.js) | Hard | polymorphic factory |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | validation utility |

## Run a program

From the repository root:

```sh
node class-static-methods/01-static-call.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Attach factories and utilities to classes rather than instances.

**What is the smallest example?** See Program 01, which demonstrates static call.

**Which edge case should I study?** Program 07 demonstrates static setter. static setter.

**How can it be used in a workflow?** Program 10 demonstrates validation utility.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** inheritance. Expected output: "7".

**What does Program 05 demonstrate?** override. Expected output: "2".

**What does Program 06 demonstrate?** static getter. Expected output: "prod".

**What does Program 08 demonstrate?** computed static. Expected output: "done".

**What does Program 09 demonstrate?** polymorphic factory. Expected output: "true".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
