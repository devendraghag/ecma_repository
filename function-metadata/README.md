# Function Metadata and Name Inference

Edition: **ES2015+**

## What is this feature?

Inspect function names, length, inferred accessor names, and constructor prototypes.

## Basic syntax

```js
const greet=function(){}; console.log(greet.name);
```

## How it works

- **inferred variable name:** inferred variable name.
- **arrow name:** arrow name.
- **explicit expression name:** explicit expression name.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-inferred-variable-name.js](01-inferred-variable-name.js) | Easy | inferred variable name |
| 02 | [02-arrow-name.js](02-arrow-name.js) | Easy | arrow name |
| 03 | [03-explicit-expression-name.js](03-explicit-expression-name.js) | Easy | explicit expression name |
| 04 | [04-method-name.js](04-method-name.js) | Medium | method name |
| 05 | [05-accessor-names.js](05-accessor-names.js) | Medium | accessor names |
| 06 | [06-length.js](06-length.js) | Medium | length |
| 07 | [07-default-affects-length.js](07-default-affects-length.js) | Hard | default affects length |
| 08 | [08-rest-excluded.js](08-rest-excluded.js) | Hard | rest excluded |
| 09 | [09-arrow-no-prototype.js](09-arrow-no-prototype.js) | Hard | arrow no prototype |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | bound metadata |

## Run a program

From the repository root:

```sh
node function-metadata/01-inferred-variable-name.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Inspect function names, length, inferred accessor names, and constructor prototypes.

**What is the smallest example?** See Program 01, which demonstrates inferred variable name.

**Which edge case should I study?** Program 07 demonstrates default affects length. default affects length.

**How can it be used in a workflow?** Program 10 demonstrates bound metadata.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** method name. Expected output: "read".

**What does Program 05 demonstrate?** accessor names. Expected output: "get value set value".

**What does Program 06 demonstrate?** length. Expected output: "3".

**What does Program 08 demonstrate?** rest excluded. Expected output: "1".

**What does Program 09 demonstrate?** arrow no prototype. Expected output: "false true".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
