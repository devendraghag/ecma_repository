# Object getOwnPropertySymbols

Edition: **ES2015**

## What is this feature?

Inspect own symbol keys without confusing them with string or inherited keys.

## Basic syntax

```js
const s = Symbol(); console.log(Object.getOwnPropertySymbols({ [s]: 1 }).length);
```

## How it works

- **one symbol:** one symbol.
- **no symbols:** no symbols.
- **key identity:** key identity.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-one-symbol.js](01-one-symbol.js) | Easy | one symbol |
| 02 | [02-no-symbols.js](02-no-symbols.js) | Easy | no symbols |
| 03 | [03-key-identity.js](03-key-identity.js) | Easy | key identity |
| 04 | [04-read-value.js](04-read-value.js) | Medium | read value |
| 05 | [05-strings-excluded.js](05-strings-excluded.js) | Medium | strings excluded |
| 06 | [06-inherited-excluded.js](06-inherited-excluded.js) | Medium | inherited excluded |
| 07 | [07-nonenumerable-included.js](07-nonenumerable-included.js) | Hard | nonenumerable included |
| 08 | [08-description.js](08-description.js) | Hard | description |
| 09 | [09-reflect-comparison.js](09-reflect-comparison.js) | Hard | Reflect comparison |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | metadata extraction |

## Run a program

From the repository root:

```sh
node object-get-own-property-symbols/01-one-symbol.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Inspect own symbol keys without confusing them with string or inherited keys.

**What is the smallest example?** See Program 01, which demonstrates one symbol.

**Which edge case should I study?** Program 07 demonstrates nonenumerable included. nonenumerable included.

**How can it be used in a workflow?** Program 10 demonstrates metadata extraction.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** read value. Expected output: "7".

**What does Program 05 demonstrate?** strings excluded. Expected output: "1 1".

**What does Program 06 demonstrate?** inherited excluded. Expected output: "0".

**What does Program 08 demonstrate?** description. Expected output: "id".

**What does Program 09 demonstrate?** Reflect comparison. Expected output: "2".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
