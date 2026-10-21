# Function Constructor

Edition: **ES1+**

## What is this feature?

Construct functions from fixed trusted strings and observe global rather than local scope.

## Basic syntax

```js
const add = new Function("a", "b", "return a + b;"); console.log(add(2, 3));
```

## How it works

- **basic:** basic.
- **without new:** without new.
- **length:** length.

## Important rules

- Never construct functions from untrusted input. Fixed functions are preferable for fixed logic.
- Function constructor bodies do not capture local lexical bindings.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-basic.js](01-basic.js) | Easy | basic |
| 02 | [02-without-new.js](02-without-new.js) | Easy | without new |
| 03 | [03-length.js](03-length.js) | Easy | length |
| 04 | [04-name.js](04-name.js) | Medium | name |
| 05 | [05-no-local-capture.js](05-no-local-capture.js) | Medium | no local capture |
| 06 | [06-strict-body.js](06-strict-body.js) | Medium | strict body |
| 07 | [07-parse-error.js](07-parse-error.js) | Hard | parse error |
| 08 | [08-explicit-inputs.js](08-explicit-inputs.js) | Hard | explicit inputs |
| 09 | [09-ordinary-alternative.js](09-ordinary-alternative.js) | Hard | ordinary alternative |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | trusted formula |

## Run a program

From the repository root:

```sh
node function-constructor/01-basic.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Construct functions from fixed trusted strings and observe global rather than local scope.

**What is the smallest example?** See Program 01, which demonstrates basic.

**Which edge case should I study?** Program 07 demonstrates parse error. parse error.

**How can it be used in a workflow?** Program 10 demonstrates trusted formula.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** name. Expected output: "anonymous".

**What does Program 05 demonstrate?** no local capture. Expected output: "undefined".

**What does Program 06 demonstrate?** strict body. Expected output: "undefined".

**What does Program 08 demonstrate?** explicit inputs. Expected output: "300".

**What does Program 09 demonstrate?** ordinary alternative. Expected output: "25".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
