# Arguments Object

Edition: **ES1+**

## What is this feature?

Compare normal-function arguments with arrays, rest parameters, and lexical arrow access.

## Basic syntax

```js
function f() { return arguments.length; } console.log(f(1, 2, 3));
```

## How it works

- **count:** count.
- **index:** index.
- **not array:** not array.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-count.js](01-count.js) | Easy | count |
| 02 | [02-index.js](02-index.js) | Easy | index |
| 03 | [03-not-array.js](03-not-array.js) | Easy | not array |
| 04 | [04-convert.js](04-convert.js) | Medium | convert |
| 05 | [05-spread.js](05-spread.js) | Medium | spread |
| 06 | [06-strict-unmapped.js](06-strict-unmapped.js) | Medium | strict unmapped |
| 07 | [07-sloppy-mapped.js](07-sloppy-mapped.js) | Hard | sloppy mapped |
| 08 | [08-default-unmapped.js](08-default-unmapped.js) | Hard | default unmapped |
| 09 | [09-arrow-lexical-access.js](09-arrow-lexical-access.js) | Hard | arrow lexical access |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | rest difference |

## Run a program

From the repository root:

```sh
node arguments-object/01-count.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Compare normal-function arguments with arrays, rest parameters, and lexical arrow access.

**What is the smallest example?** See Program 01, which demonstrates count.

**Which edge case should I study?** Program 07 demonstrates sloppy mapped. Standalone CommonJS without a strict directive maps simple parameters to arguments..

**How can it be used in a workflow?** Program 10 demonstrates rest difference.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** convert. Expected output: "6".

**What does Program 05 demonstrate?** spread. Expected output: "A,B".

**What does Program 06 demonstrate?** strict unmapped. Expected output: "1".

**What does Program 08 demonstrate?** default unmapped. Expected output: "2".

**What does Program 09 demonstrate?** arrow lexical access. Expected output: "7".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
