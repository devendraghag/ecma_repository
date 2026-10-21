# Stable Sorting

Edition: **ES2019**

## What is this feature?

Preserve input order among records that compare equally.

## Basic syntax

```js
const a = [{ id: "A", k: 1 }, { id: "B", k: 1 }]; console.log(a.sort((a,b) => a.k - b.k).map(x => x.id).join(","));
```

## How it works

- **equal keys:** equal keys.
- **mixed keys:** mixed keys.
- **zero comparator:** zero comparator.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-equal-keys.js](01-equal-keys.js) | Easy | equal keys |
| 02 | [02-mixed-keys.js](02-mixed-keys.js) | Easy | mixed keys |
| 03 | [03-zero-comparator.js](03-zero-comparator.js) | Easy | zero comparator |
| 04 | [04-descending-ties.js](04-descending-ties.js) | Medium | descending ties |
| 05 | [05-mutation.js](05-mutation.js) | Medium | mutation |
| 06 | [06-copy-sorting.js](06-copy-sorting.js) | Medium | copy sorting |
| 07 | [07-tosorted-stable.js](07-tosorted-stable.js) | Hard | toSorted stable |
| 08 | [08-secondary-key.js](08-secondary-key.js) | Hard | secondary key |
| 09 | [09-empty.js](09-empty.js) | Hard | empty |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | priority queue |

## Run a program

From the repository root:

```sh
node stable-sort/01-equal-keys.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Preserve input order among records that compare equally.

**What is the smallest example?** See Program 01, which demonstrates equal keys.

**Which edge case should I study?** Program 07 demonstrates toSorted stable. toSorted stable.

**How can it be used in a workflow?** Program 10 demonstrates priority queue.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** descending ties. Expected output: "B,A,C".

**What does Program 05 demonstrate?** mutation. Expected output: "true".

**What does Program 06 demonstrate?** copy sorting. Expected output: "2,1 1,2".

**What does Program 08 demonstrate?** secondary key. Expected output: "1,2".

**What does Program 09 demonstrate?** empty. Expected output: "0".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
