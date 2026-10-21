# Modern Typed Array Methods

Edition: **ES2022–ES2023**

## What is this feature?

Apply relative indexing, reverse search, and copying methods to typed arrays.

## Basic syntax

```js
console.log(new Uint8Array([10,20,30]).at(-1));
```

## How it works

- **at:** at.
- **out of range:** out of range.
- **findLast:** findLast.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-at.js](01-at.js) | Easy | at |
| 02 | [02-out-of-range.js](02-out-of-range.js) | Easy | out of range |
| 03 | [03-findlast.js](03-findlast.js) | Easy | findLast |
| 04 | [04-findlastindex.js](04-findlastindex.js) | Medium | findLastIndex |
| 05 | [05-tosorted.js](05-tosorted.js) | Medium | toSorted |
| 06 | [06-toreversed.js](06-toreversed.js) | Medium | toReversed |
| 07 | [07-with.js](07-with.js) | Hard | with |
| 08 | [08-unchanged.js](08-unchanged.js) | Hard | unchanged |
| 09 | [09-range-error.js](09-range-error.js) | Hard | range error |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | typed conversion |

## Run a program

From the repository root:

```sh
node typed-array-modern-methods/01-at.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Apply relative indexing, reverse search, and copying methods to typed arrays.

**What is the smallest example?** See Program 01, which demonstrates at.

**Which edge case should I study?** Program 07 demonstrates with. with.

**How can it be used in a workflow?** Program 10 demonstrates typed conversion.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** findLastIndex. Expected output: "3".

**What does Program 05 demonstrate?** toSorted. Expected output: "1,2,10".

**What does Program 06 demonstrate?** toReversed. Expected output: "3,2,1".

**What does Program 08 demonstrate?** unchanged. Expected output: "3,1,2".

**What does Program 09 demonstrate?** range error. Expected output: "RangeError".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
