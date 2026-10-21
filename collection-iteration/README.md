# Map and Set Iteration APIs

Edition: **ES2015**

## What is this feature?

Inspect keys, values, entries, forEach arguments, clearing, and insertion order.

## Basic syntax

```js
console.log([...new Map([["a", 1], ["b", 2]]).keys()].join(","));
```

## How it works

- **map keys:** map keys.
- **map values:** map values.
- **map entries:** map entries.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-map-keys.js](01-map-keys.js) | Easy | map keys |
| 02 | [02-map-values.js](02-map-values.js) | Easy | map values |
| 03 | [03-map-entries.js](03-map-entries.js) | Easy | map entries |
| 04 | [04-map-foreach.js](04-map-foreach.js) | Medium | map forEach |
| 05 | [05-map-clear.js](05-map-clear.js) | Medium | map clear |
| 06 | [06-set-keys-values.js](06-set-keys-values.js) | Medium | set keys values |
| 07 | [07-set-entries.js](07-set-entries.js) | Hard | set entries |
| 08 | [08-set-foreach.js](08-set-foreach.js) | Hard | set forEach |
| 09 | [09-set-clear.js](09-set-clear.js) | Hard | set clear |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | insertion order |

## Run a program

From the repository root:

```sh
node collection-iteration/01-map-keys.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Inspect keys, values, entries, forEach arguments, clearing, and insertion order.

**What is the smallest example?** See Program 01, which demonstrates map keys.

**Which edge case should I study?** Program 07 demonstrates set entries. set entries.

**How can it be used in a workflow?** Program 10 demonstrates insertion order.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** map forEach. Expected output: "a 1".

**What does Program 05 demonstrate?** map clear. Expected output: "undefined 0".

**What does Program 06 demonstrate?** set keys values. Expected output: "1,2 1,2".

**What does Program 08 demonstrate?** set forEach. Expected output: "7 7".

**What does Program 09 demonstrate?** set clear. Expected output: "0".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
