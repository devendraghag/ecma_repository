# Date and Time

Edition: **ES1+**

## What is this feature?

Use explicit UTC timestamps and distinguish local-time operations.

## Basic syntax

```js
console.log(new Date("2026-01-02T03:04:05Z").toISOString());
```

## How it works

- **ISO:** ISO.
- **epoch:** epoch.
- **UTC factory:** UTC factory.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-iso.js](01-iso.js) | Easy | ISO |
| 02 | [02-epoch.js](02-epoch.js) | Easy | epoch |
| 03 | [03-utc-factory.js](03-utc-factory.js) | Easy | UTC factory |
| 04 | [04-utc-fields.js](04-utc-fields.js) | Medium | UTC fields |
| 05 | [05-parse.js](05-parse.js) | Medium | parse |
| 06 | [06-invalid.js](06-invalid.js) | Medium | invalid |
| 07 | [07-elapsed.js](07-elapsed.js) | Hard | elapsed |
| 08 | [08-update.js](08-update.js) | Hard | update |
| 09 | [09-json.js](09-json.js) | Hard | JSON |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | clock local format |

## Run a program

From the repository root:

```sh
node date/01-iso.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Use explicit UTC timestamps and distinguish local-time operations.

**What is the smallest example?** See Program 01, which demonstrates ISO.

**Which edge case should I study?** Program 07 demonstrates elapsed. elapsed.

**How can it be used in a workflow?** Program 10 demonstrates clock local format.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** UTC fields. Expected output: "2026 0 2 3".

**What does Program 05 demonstrate?** parse. Expected output: "1000".

**What does Program 06 demonstrate?** invalid. Expected output: "true".

**What does Program 08 demonstrate?** update. Expected output: "2026-01-03T00:00:00.000Z".

**What does Program 09 demonstrate?** JSON. Expected output: "2026-01-01T00:00:00.000Z".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
