# globalThis

Edition: **ES2020**

## What is this feature?

Access the global object consistently while distinguishing local and module bindings.

## Basic syntax

```js
console.log(typeof globalThis);
```

## How it works

- **exists:** exists.
- **self:** self.
- **standard global:** standard global.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-exists.js](01-exists.js) | Easy | exists |
| 02 | [02-self.js](02-self.js) | Easy | self |
| 03 | [03-standard-global.js](03-standard-global.js) | Easy | standard global |
| 04 | [04-property.js](04-property.js) | Medium | property |
| 05 | [05-local-distinct.js](05-local-distinct.js) | Medium | local distinct |
| 06 | [06-function-access.js](06-function-access.js) | Medium | function access |
| 07 | [07-computed-property.js](07-computed-property.js) | Hard | computed property |
| 08 | [08-cleanup.js](08-cleanup.js) | Hard | cleanup |
| 09 | [09-strict-compatible.js](09-strict-compatible.js) | Hard | strict compatible |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | capability check |

## Run a program

From the repository root:

```sh
node global-this/01-exists.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Access the global object consistently while distinguishing local and module bindings.

**What is the smallest example?** See Program 01, which demonstrates exists.

**Which edge case should I study?** Program 07 demonstrates computed property. computed property.

**How can it be used in a workflow?** Program 10 demonstrates capability check.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** property. Expected output: "true".

**What does Program 05 demonstrate?** local distinct. Expected output: "false".

**What does Program 06 demonstrate?** function access. Expected output: "true".

**What does Program 08 demonstrate?** cleanup. Expected output: "false".

**What does Program 09 demonstrate?** strict compatible. Expected output: "true".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
