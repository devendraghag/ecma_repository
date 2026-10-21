# Additional Operators

Edition: **ES1+**

## What is this feature?

Demonstrate property, unary, bitwise, and compound-assignment operators.

## Basic syntax

```js
const x = { a: 1 }; console.log(delete x.a, Object.hasOwn(x, "a"));
```

## How it works

- **delete:** delete.
- **in:** in.
- **void:** void.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-delete.js](01-delete.js) | Easy | delete |
| 02 | [02-in.js](02-in.js) | Easy | in |
| 03 | [03-void.js](03-void.js) | Easy | void |
| 04 | [04-unary.js](04-unary.js) | Medium | unary |
| 05 | [05-bitwise-not.js](05-bitwise-not.js) | Medium | bitwise not |
| 06 | [06-signed-shift.js](06-signed-shift.js) | Medium | signed shift |
| 07 | [07-unsigned-shift.js](07-unsigned-shift.js) | Hard | unsigned shift |
| 08 | [08-decrement.js](08-decrement.js) | Hard | decrement |
| 09 | [09-compound.js](09-compound.js) | Hard | compound |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | permission mask |

## Run a program

From the repository root:

```sh
node operators/01-delete.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Demonstrate property, unary, bitwise, and compound-assignment operators.

**What is the smallest example?** See Program 01, which demonstrates delete.

**Which edge case should I study?** Program 07 demonstrates unsigned shift. unsigned shift.

**How can it be used in a workflow?** Program 10 demonstrates permission mask.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** unary. Expected output: "12 -12".

**What does Program 05 demonstrate?** bitwise not. Expected output: "-6".

**What does Program 06 demonstrate?** signed shift. Expected output: "-4".

**What does Program 08 demonstrate?** decrement. Expected output: "3 2".

**What does Program 09 demonstrate?** compound. Expected output: "1".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
