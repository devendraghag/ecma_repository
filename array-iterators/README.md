# Array Iterators

Edition: **ES2015**

## What is this feature?

Compare keys, values, entries, iterator state, sparse slots, and live traversal.

## Basic syntax

```js
console.log([...["A", "B"].keys()].join(","));
```

## How it works

- **keys:** keys.
- **values:** values.
- **entries:** entries.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-keys.js](01-keys.js) | Easy | keys |
| 02 | [02-values.js](02-values.js) | Easy | values |
| 03 | [03-entries.js](03-entries.js) | Easy | entries |
| 04 | [04-next.js](04-next.js) | Medium | next |
| 05 | [05-sparse-keys.js](05-sparse-keys.js) | Medium | sparse keys |
| 06 | [06-sparse-values.js](06-sparse-values.js) | Medium | sparse values |
| 07 | [07-live-array.js](07-live-array.js) | Hard | live array |
| 08 | [08-iterator-itself.js](08-iterator-itself.js) | Hard | iterator itself |
| 09 | [09-empty.js](09-empty.js) | Hard | empty |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | indexed records |

## Run a program

From the repository root:

```sh
node array-iterators/01-keys.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Compare keys, values, entries, iterator state, sparse slots, and live traversal.

**What is the smallest example?** See Program 01, which demonstrates keys.

**Which edge case should I study?** Program 07 demonstrates live array. live array.

**How can it be used in a workflow?** Program 10 demonstrates indexed records.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** next. Expected output: "7 true".

**What does Program 05 demonstrate?** sparse keys. Expected output: "0,1,2".

**What does Program 06 demonstrate?** sparse values. Expected output: "[null,null]".

**What does Program 08 demonstrate?** iterator itself. Expected output: "true".

**What does Program 09 demonstrate?** empty. Expected output: "true".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
