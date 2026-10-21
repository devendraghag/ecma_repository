# FinalizationRegistry

Edition: **ES2021**

## What is this feature?

Register and unregister cleanup holdings without assuming garbage-collection timing.

## Basic syntax

```js
const registry=new FinalizationRegistry(()=>{}); console.log(registry instanceof FinalizationRegistry);
```

## How it works

- **construct:** construct.
- **register return:** register return.
- **unregister token:** unregister token.

## Important rules

- Garbage collection and callbacks are nondeterministic and may never run before shutdown.
- These examples verify registration and explicit unregistration; they never force or await garbage collection.
- Avoid holding the target strongly through the held value or cleanup closure.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-construct.js](01-construct.js) | Easy | construct |
| 02 | [02-register-return.js](02-register-return.js) | Easy | register return |
| 03 | [03-unregister-token.js](03-unregister-token.js) | Easy | unregister token |
| 04 | [04-unknown-token.js](04-unknown-token.js) | Medium | unknown token |
| 05 | [05-one-shot-unregister.js](05-one-shot-unregister.js) | Medium | one-shot unregister |
| 06 | [06-multiple-registrations-token.js](06-multiple-registrations-token.js) | Medium | multiple registrations token |
| 07 | [07-primitive-invalid.js](07-primitive-invalid.js) | Hard | primitive invalid |
| 08 | [08-same-target-holdings-invalid.js](08-same-target-holdings-invalid.js) | Hard | same target holdings invalid |
| 09 | [09-callback-not-synchronously-forced.js](09-callback-not-synchronously-forced.js) | Hard | callback not synchronously forced |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | explicit release |

## Run a program

From the repository root:

```sh
node finalization-registry/01-construct.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Register and unregister cleanup holdings without assuming garbage-collection timing.

**What is the smallest example?** See Program 01, which demonstrates construct.

**Which edge case should I study?** Program 07 demonstrates primitive invalid. primitive invalid.

**How can it be used in a workflow?** Program 10 demonstrates explicit release.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** unknown token. Expected output: "false".

**What does Program 05 demonstrate?** one-shot unregister. Expected output: "true false".

**What does Program 06 demonstrate?** multiple registrations token. Expected output: "true".

**What does Program 08 demonstrate?** same target holdings invalid. Expected output: "TypeError".

**What does Program 09 demonstrate?** callback not synchronously forced. Expected output: "false".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
