# Temporal Dead Zone

Edition: **ES2015**

## What is this feature?

Observe uninitialized lexical bindings and declaration timing errors.

## Basic syntax

```js
try { console.log(value); let value = 1; } catch (e) { console.log(e.name); }
```

## How it works

- **let before init:** let before init.
- **const before init:** const before init.
- **typeof tdz:** typeof tdz.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-let-before-init.js](01-let-before-init.js) | Easy | let before init |
| 02 | [02-const-before-init.js](02-const-before-init.js) | Easy | const before init |
| 03 | [03-typeof-tdz.js](03-typeof-tdz.js) | Easy | typeof tdz |
| 04 | [04-typeof-absent.js](04-typeof-absent.js) | Medium | typeof absent |
| 05 | [05-shadow-outer.js](05-shadow-outer.js) | Medium | shadow outer |
| 06 | [06-after-initialization.js](06-after-initialization.js) | Medium | after initialization |
| 07 | [07-closure-called-later.js](07-closure-called-later.js) | Hard | closure called later |
| 08 | [08-closure-too-early.js](08-closure-too-early.js) | Hard | closure too early |
| 09 | [09-parameter-tdz.js](09-parameter-tdz.js) | Hard | parameter tdz |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | class initialization |

## Run a program

From the repository root:

```sh
node temporal-dead-zone/01-let-before-init.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Observe uninitialized lexical bindings and declaration timing errors.

**What is the smallest example?** See Program 01, which demonstrates let before init.

**Which edge case should I study?** Program 07 demonstrates closure called later. closure called later.

**How can it be used in a workflow?** Program 10 demonstrates class initialization.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** typeof absent. Expected output: "undefined".

**What does Program 05 demonstrate?** shadow outer. Expected output: "ReferenceError".

**What does Program 06 demonstrate?** after initialization. Expected output: "7".

**What does Program 08 demonstrate?** closure too early. Expected output: "ReferenceError".

**What does Program 09 demonstrate?** parameter tdz. Expected output: "ReferenceError".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
