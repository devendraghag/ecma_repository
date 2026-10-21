# Object setPrototypeOf

Edition: **ES2015**

## What is this feature?

Change an object prototype and observe lookup, identity, and restrictions.

## Basic syntax

```js
const x = {}; Object.setPrototypeOf(x, { a: 1 }); console.log(x.a);
```

## How it works

- **set prototype:** set prototype.
- **return target:** return target.
- **null prototype:** null prototype.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-set-prototype.js](01-set-prototype.js) | Easy | set prototype |
| 02 | [02-return-target.js](02-return-target.js) | Easy | return target |
| 03 | [03-null-prototype.js](03-null-prototype.js) | Easy | null prototype |
| 04 | [04-own-shadow.js](04-own-shadow.js) | Medium | own shadow |
| 05 | [05-inherited-update.js](05-inherited-update.js) | Medium | inherited update |
| 06 | [06-cycle-rejected.js](06-cycle-rejected.js) | Medium | cycle rejected |
| 07 | [07-nonextensible-rejected.js](07-nonextensible-rejected.js) | Hard | nonextensible rejected |
| 08 | [08-same-allowed.js](08-same-allowed.js) | Hard | same allowed |
| 09 | [09-reflect-return.js](09-reflect-return.js) | Hard | Reflect return |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | prefer construction |

## Run a program

From the repository root:

```sh
node object-set-prototype-of/01-set-prototype.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Change an object prototype and observe lookup, identity, and restrictions.

**What is the smallest example?** See Program 01, which demonstrates set prototype.

**Which edge case should I study?** Program 07 demonstrates nonextensible rejected. nonextensible rejected.

**How can it be used in a workflow?** Program 10 demonstrates prefer construction.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** own shadow. Expected output: "2".

**What does Program 05 demonstrate?** inherited update. Expected output: "9".

**What does Program 06 demonstrate?** cycle rejected. Expected output: "TypeError".

**What does Program 08 demonstrate?** same allowed. Expected output: "true".

**What does Program 09 demonstrate?** Reflect return. Expected output: "false".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
