# Object Inspection

Edition: **ES3–ES2017**

## What is this feature?

Inspect names, descriptors, ownership, enumerability, and prototypes.

## Basic syntax

```js
const x = Object.defineProperty({ a: 1 }, "hidden", { value: 2 }); console.log(Object.getOwnPropertyNames(x).join(","));
```

## How it works

- **own names:** own names.
- **keys vs names:** keys vs names.
- **descriptor:** descriptor.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-own-names.js](01-own-names.js) | Easy | own names |
| 02 | [02-keys-vs-names.js](02-keys-vs-names.js) | Easy | keys vs names |
| 03 | [03-descriptor.js](03-descriptor.js) | Easy | descriptor |
| 04 | [04-missing.js](04-missing.js) | Medium | missing |
| 05 | [05-descriptors.js](05-descriptors.js) | Medium | descriptors |
| 06 | [06-prototype.js](06-prototype.js) | Medium | prototype |
| 07 | [07-ownership.js](07-ownership.js) | Hard | ownership |
| 08 | [08-enumerability.js](08-enumerability.js) | Hard | enumerability |
| 09 | [09-prototype-predicate.js](09-prototype-predicate.js) | Hard | prototype predicate |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | symbol descriptors |

## Run a program

From the repository root:

```sh
node object-inspection/01-own-names.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Inspect names, descriptors, ownership, enumerability, and prototypes.

**What is the smallest example?** See Program 01, which demonstrates own names.

**Which edge case should I study?** Program 07 demonstrates ownership. ownership.

**How can it be used in a workflow?** Program 10 demonstrates symbol descriptors.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** missing. Expected output: "undefined".

**What does Program 05 demonstrate?** descriptors. Expected output: "1 function".

**What does Program 06 demonstrate?** prototype. Expected output: "true".

**What does Program 08 demonstrate?** enumerability. Expected output: "true".

**What does Program 09 demonstrate?** prototype predicate. Expected output: "true".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
