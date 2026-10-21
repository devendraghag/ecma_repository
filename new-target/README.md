# new.target

Edition: **ES2015**

## What is this feature?

Detect construction and observe the target forwarded by super or Reflect.construct.

## Basic syntax

```js
function Item() { return new.target; } console.log(Item());
```

## How it works

- **ordinary call:** ordinary call.
- **construction:** construction.
- **require new:** require new.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-ordinary-call.js](01-ordinary-call.js) | Easy | ordinary call |
| 02 | [02-construction.js](02-construction.js) | Easy | construction |
| 03 | [03-require-new.js](03-require-new.js) | Easy | require new |
| 04 | [04-derived-target.js](04-derived-target.js) | Medium | derived target |
| 05 | [05-arrow-capture.js](05-arrow-capture.js) | Medium | arrow capture |
| 06 | [06-reflect-target.js](06-reflect-target.js) | Medium | Reflect target |
| 07 | [07-abstract-base.js](07-abstract-base.js) | Hard | abstract base |
| 08 | [08-factory-fallback.js](08-factory-fallback.js) | Hard | factory fallback |
| 09 | [09-bound-constructor.js](09-bound-constructor.js) | Hard | bound constructor |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | polymorphic model |

## Run a program

From the repository root:

```sh
node new-target/01-ordinary-call.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Detect construction and observe the target forwarded by super or Reflect.construct.

**What is the smallest example?** See Program 01, which demonstrates ordinary call.

**Which edge case should I study?** Program 07 demonstrates abstract base. abstract base.

**How can it be used in a workflow?** Program 10 demonstrates polymorphic model.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** derived target. Expected output: "B".

**What does Program 05 demonstrate?** arrow capture. Expected output: "true".

**What does Program 06 demonstrate?** Reflect target. Expected output: "B".

**What does Program 08 demonstrate?** factory fallback. Expected output: "Asha".

**What does Program 09 demonstrate?** bound constructor. Expected output: "true".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
