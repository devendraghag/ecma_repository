# Object Prototypes

Edition: **ES1+**

## What is this feature?

Follow prototype lookup, ownership, shadowing, and null-prototype dictionaries.

## Basic syntax

```js
const x = Object.create({ role: "USER" }); console.log(x.role);
```

## How it works

- **inherit:** inherit.
- **own keys:** own keys.
- **prototype:** prototype.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-inherit.js](01-inherit.js) | Easy | inherit |
| 02 | [02-own-keys.js](02-own-keys.js) | Easy | own keys |
| 03 | [03-prototype.js](03-prototype.js) | Easy | prototype |
| 04 | [04-predicate.js](04-predicate.js) | Medium | predicate |
| 05 | [05-shadow.js](05-shadow.js) | Medium | shadow |
| 06 | [06-delete-shadow.js](06-delete-shadow.js) | Medium | delete shadow |
| 07 | [07-enumerable.js](07-enumerable.js) | Hard | enumerable |
| 08 | [08-null-prototype.js](08-null-prototype.js) | Hard | null prototype |
| 09 | [09-constructor-prototype.js](09-constructor-prototype.js) | Hard | constructor prototype |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | safe dictionary |

## Run a program

From the repository root:

```sh
node object-prototypes/01-inherit.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Follow prototype lookup, ownership, shadowing, and null-prototype dictionaries.

**What is the smallest example?** See Program 01, which demonstrates inherit.

**Which edge case should I study?** Program 07 demonstrates enumerable. enumerable.

**How can it be used in a workflow?** Program 10 demonstrates safe dictionary.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** predicate. Expected output: "true".

**What does Program 05 demonstrate?** shadow. Expected output: "2 1".

**What does Program 06 demonstrate?** delete shadow. Expected output: "1".

**What does Program 08 demonstrate?** null prototype. Expected output: "null true".

**What does Program 09 demonstrate?** constructor prototype. Expected output: "true".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
