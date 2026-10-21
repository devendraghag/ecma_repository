# import.meta

Edition: **ES2020**

## What is this feature?

Inspect module metadata without assuming nonstandard host fields exist.

## Basic syntax

```js
console.log(typeof import.meta.url);
```

## How it works

- **url string:** url string.
- **file scheme:** file scheme.
- **own url:** own url.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.
- This folder declares type: module so Node.js runs its .js files as ES modules.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-url-string.js](01-url-string.js) | Easy | url string |
| 02 | [02-file-scheme.js](02-file-scheme.js) | Easy | file scheme |
| 03 | [03-own-url.js](03-own-url.js) | Easy | own url |
| 04 | [04-null-prototype.js](04-null-prototype.js) | Medium | null prototype |
| 05 | [05-same-object.js](05-same-object.js) | Medium | same object |
| 06 | [06-module-this.js](06-module-this.js) | Medium | module this |
| 07 | [07-relative-url.js](07-relative-url.js) | Hard | relative URL |
| 08 | [08-custom-field.js](08-custom-field.js) | Hard | custom field |
| 09 | [09-per-module-identity.js](09-per-module-identity.js) | Hard | per module identity |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | asset location |

## Run a program

From the repository root:

```sh
node import-meta/01-url-string.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Inspect module metadata without assuming nonstandard host fields exist.

**What is the smallest example?** See Program 01, which demonstrates url string.

**Which edge case should I study?** Program 07 demonstrates relative URL. URL is a host API used to resolve a location from the standardized metadata object..

**How can it be used in a workflow?** Program 10 demonstrates asset location.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** null prototype. Expected output: "null".

**What does Program 05 demonstrate?** same object. Expected output: "true".

**What does Program 06 demonstrate?** module this. Expected output: "undefined".

**What does Program 08 demonstrate?** custom field. Expected output: "learning".

**What does Program 09 demonstrate?** per module identity. Expected output: "false".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
