# Class Inheritance

Edition: **ES2015**

## What is this feature?

Extend classes, call super, override methods, and subclass built-ins.

## Basic syntax

```js
class Animal { speak() { return "sound"; } } class Dog extends Animal {} console.log(new Dog().speak());
```

## How it works

- **extends:** extends.
- **super constructor:** super constructor.
- **override:** override.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-extends.js](01-extends.js) | Easy | extends |
| 02 | [02-super-constructor.js](02-super-constructor.js) | Easy | super constructor |
| 03 | [03-override.js](03-override.js) | Easy | override |
| 04 | [04-super-method.js](04-super-method.js) | Medium | super method |
| 05 | [05-instanceof-chain.js](05-instanceof-chain.js) | Medium | instanceof chain |
| 06 | [06-inherited-static.js](06-inherited-static.js) | Medium | inherited static |
| 07 | [07-array-subclass.js](07-array-subclass.js) | Hard | array subclass |
| 08 | [08-error-subclass.js](08-error-subclass.js) | Hard | error subclass |
| 09 | [09-super-before-this.js](09-super-before-this.js) | Hard | super before this |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | service extension |

## Run a program

From the repository root:

```sh
node class-inheritance/01-extends.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Extend classes, call super, override methods, and subclass built-ins.

**What is the smallest example?** See Program 01, which demonstrates extends.

**Which edge case should I study?** Program 07 demonstrates array subclass. array subclass.

**How can it be used in a workflow?** Program 10 demonstrates service extension.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** super method. Expected output: "2".

**What does Program 05 demonstrate?** instanceof chain. Expected output: "true true".

**What does Program 06 demonstrate?** inherited static. Expected output: "7".

**What does Program 08 demonstrate?** error subclass. Expected output: "ValidationError".

**What does Program 09 demonstrate?** super before this. Expected output: "ReferenceError".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
