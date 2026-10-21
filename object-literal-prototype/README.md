# Object Literal Prototype

Edition: **ES2015**

## What is this feature?

Use the special __proto__ initializer and distinguish computed data properties.

## Basic syntax

```js
const p = { role: "USER" }; const x = { __proto__: p }; console.log(x.role);
```

## How it works

- **initializer:** initializer.
- **identity:** identity.
- **null:** null.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-initializer.js](01-initializer.js) | Easy | initializer |
| 02 | [02-identity.js](02-identity.js) | Easy | identity |
| 03 | [03-null.js](03-null.js) | Easy | null |
| 04 | [04-not-own-property.js](04-not-own-property.js) | Medium | not own property |
| 05 | [05-computed-data-key.js](05-computed-data-key.js) | Medium | computed data key |
| 06 | [06-primitive-ignored.js](06-primitive-ignored.js) | Medium | primitive ignored |
| 07 | [07-own-overrides.js](07-own-overrides.js) | Hard | own overrides |
| 08 | [08-json-distinction.js](08-json-distinction.js) | Hard | JSON distinction |
| 09 | [09-spread-distinction.js](09-spread-distinction.js) | Hard | spread distinction |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | shared behavior |

## Run a program

From the repository root:

```sh
node object-literal-prototype/01-initializer.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Use the special __proto__ initializer and distinguish computed data properties.

**What is the smallest example?** See Program 01, which demonstrates initializer.

**Which edge case should I study?** Program 07 demonstrates own overrides. own overrides.

**How can it be used in a workflow?** Program 10 demonstrates shared behavior.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** not own property. Expected output: "false".

**What does Program 05 demonstrate?** computed data key. Expected output: "true 7".

**What does Program 06 demonstrate?** primitive ignored. Expected output: "true".

**What does Program 08 demonstrate?** JSON distinction. Expected output: "true".

**What does Program 09 demonstrate?** spread distinction. Expected output: "true 7".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
