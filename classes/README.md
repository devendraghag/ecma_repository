# Classes and Class Expressions

Edition: **ES2015**

## What is this feature?

Create class instances, methods, accessors, expressions, and inspect strict class behavior.

## Basic syntax

```js
class User { constructor(name) { this.name = name; } } console.log(new User("Asha").name);
```

## How it works

- **declaration:** declaration.
- **method:** method.
- **expression:** expression.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-declaration.js](01-declaration.js) | Easy | declaration |
| 02 | [02-method.js](02-method.js) | Easy | method |
| 03 | [03-expression.js](03-expression.js) | Easy | expression |
| 04 | [04-named-expression.js](04-named-expression.js) | Medium | named expression |
| 05 | [05-shared-method.js](05-shared-method.js) | Medium | shared method |
| 06 | [06-getter.js](06-getter.js) | Medium | getter |
| 07 | [07-setter.js](07-setter.js) | Hard | setter |
| 08 | [08-new-required.js](08-new-required.js) | Hard | new required |
| 09 | [09-strict-methods.js](09-strict-methods.js) | Hard | strict methods |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | model |

## Run a program

From the repository root:

```sh
node classes/01-declaration.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Create class instances, methods, accessors, expressions, and inspect strict class behavior.

**What is the smallest example?** See Program 01, which demonstrates declaration.

**Which edge case should I study?** Program 07 demonstrates setter. setter.

**How can it be used in a workflow?** Program 10 demonstrates model.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** named expression. Expected output: "Product".

**What does Program 05 demonstrate?** shared method. Expected output: "true".

**What does Program 06 demonstrate?** getter. Expected output: "6".

**What does Program 08 demonstrate?** new required. Expected output: "TypeError".

**What does Program 09 demonstrate?** strict methods. Expected output: "undefined".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
