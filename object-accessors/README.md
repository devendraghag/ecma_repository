# Getters and Setters

Edition: **ES5**

## What is this feature?

Expose computed properties and validate updates through accessor syntax.

## Basic syntax

```js
const x = { get value() { return 7; } }; console.log(x.value);
```

## How it works

- **getter:** getter.
- **setter:** setter.
- **computed:** computed.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-getter.js](01-getter.js) | Easy | getter |
| 02 | [02-setter.js](02-setter.js) | Easy | setter |
| 03 | [03-computed.js](03-computed.js) | Easy | computed |
| 04 | [04-live.js](04-live.js) | Medium | live |
| 05 | [05-validation.js](05-validation.js) | Medium | validation |
| 06 | [06-getter-only.js](06-getter-only.js) | Medium | getter only |
| 07 | [07-descriptor.js](07-descriptor.js) | Hard | descriptor |
| 08 | [08-define-accessor.js](08-define-accessor.js) | Hard | define accessor |
| 09 | [09-inherited-receiver.js](09-inherited-receiver.js) | Hard | inherited receiver |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | account |

## Run a program

From the repository root:

```sh
node object-accessors/01-getter.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Expose computed properties and validate updates through accessor syntax.

**What is the smallest example?** See Program 01, which demonstrates getter.

**Which edge case should I study?** Program 07 demonstrates descriptor. descriptor.

**How can it be used in a workflow?** Program 10 demonstrates account.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** live. Expected output: "36".

**What does Program 05 demonstrate?** validation. Expected output: "negative".

**What does Program 06 demonstrate?** getter only. Expected output: "TypeError".

**What does Program 08 demonstrate?** define accessor. Expected output: "42".

**What does Program 09 demonstrate?** inherited receiver. Expected output: "Asha".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
