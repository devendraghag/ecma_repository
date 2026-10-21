# Strict Mode

Edition: **ES5**

## What is this feature?

Use strict directives to expose errors and prevent accidental implicit behavior.

## Basic syntax

```js
function f() { "use strict"; return this; } console.log(f());
```

## How it works

- **this:** this.
- **undeclared:** undeclared.
- **frozen write:** frozen write.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-this.js](01-this.js) | Easy | this |
| 02 | [02-undeclared.js](02-undeclared.js) | Easy | undeclared |
| 03 | [03-frozen-write.js](03-frozen-write.js) | Easy | frozen write |
| 04 | [04-delete-fixed.js](04-delete-fixed.js) | Medium | delete fixed |
| 05 | [05-arguments.js](05-arguments.js) | Medium | arguments |
| 06 | [06-eval-local.js](06-eval-local.js) | Medium | eval local |
| 07 | [07-duplicate-parameters.js](07-duplicate-parameters.js) | Hard | duplicate parameters |
| 08 | [08-primitive-write.js](08-primitive-write.js) | Hard | primitive write |
| 09 | [09-callee-restricted.js](09-callee-restricted.js) | Hard | callee restricted |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | explicit receiver |

## Run a program

From the repository root:

```sh
node strict-mode/01-this.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Use strict directives to expose errors and prevent accidental implicit behavior.

**What is the smallest example?** See Program 01, which demonstrates this.

**Which edge case should I study?** Program 07 demonstrates duplicate parameters. duplicate parameters.

**How can it be used in a workflow?** Program 10 demonstrates explicit receiver.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** delete fixed. Expected output: "TypeError".

**What does Program 05 demonstrate?** arguments. Expected output: "1".

**What does Program 06 demonstrate?** eval local. Expected output: "undefined".

**What does Program 08 demonstrate?** primitive write. Expected output: "TypeError".

**What does Program 09 demonstrate?** callee restricted. Expected output: "TypeError".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
