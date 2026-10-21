# Symbol description

Edition: **ES2019**

## What is this feature?

Read optional descriptive labels without treating them as symbol identity.

## Basic syntax

```js
console.log(Symbol("id").description);
```

## How it works

- **label:** label.
- **no label:** no label.
- **empty label:** empty label.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-label.js](01-label.js) | Easy | label |
| 02 | [02-no-label.js](02-no-label.js) | Easy | no label |
| 03 | [03-empty-label.js](03-empty-label.js) | Easy | empty label |
| 04 | [04-registered-label.js](04-registered-label.js) | Medium | registered label |
| 05 | [05-same-label-distinct.js](05-same-label-distinct.js) | Medium | same label distinct |
| 06 | [06-numeric-label.js](06-numeric-label.js) | Medium | numeric label |
| 07 | [07-null-label.js](07-null-label.js) | Hard | null label |
| 08 | [08-undefined-label.js](08-undefined-label.js) | Hard | undefined label |
| 09 | [09-tostring-comparison.js](09-tostring-comparison.js) | Hard | toString comparison |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | metadata names |

## Run a program

From the repository root:

```sh
node symbol-description/01-label.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Read optional descriptive labels without treating them as symbol identity.

**What is the smallest example?** See Program 01, which demonstrates label.

**Which edge case should I study?** Program 07 demonstrates null label. null label.

**How can it be used in a workflow?** Program 10 demonstrates metadata names.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** registered label. Expected output: "id".

**What does Program 05 demonstrate?** same label distinct. Expected output: "false".

**What does Program 06 demonstrate?** numeric label. Expected output: "7".

**What does Program 08 demonstrate?** undefined label. Expected output: "undefined".

**What does Program 09 demonstrate?** toString comparison. Expected output: "id Symbol(id)".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
