# String matchAll

Edition: **ES2020**

## What is this feature?

Iterate all regex matches with capture groups without manually managing lastIndex.

## Basic syntax

```js
console.log([..."a1 b2".matchAll(/\d/g)].map(m=>m[0]).join(","));
```

## How it works

- **all matches:** all matches.
- **captures:** captures.
- **indexes:** indexes.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-all-matches.js](01-all-matches.js) | Easy | all matches |
| 02 | [02-captures.js](02-captures.js) | Easy | captures |
| 03 | [03-indexes.js](03-indexes.js) | Easy | indexes |
| 04 | [04-no-match.js](04-no-match.js) | Medium | no match |
| 05 | [05-global-required.js](05-global-required.js) | Medium | global required |
| 06 | [06-string-pattern.js](06-string-pattern.js) | Medium | string pattern |
| 07 | [07-named-capture.js](07-named-capture.js) | Hard | named capture |
| 08 | [08-original-state.js](08-original-state.js) | Hard | original state |
| 09 | [09-single-use-iterator.js](09-single-use-iterator.js) | Hard | single-use iterator |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | invoice IDs |

## Run a program

From the repository root:

```sh
node string-match-all/01-all-matches.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Iterate all regex matches with capture groups without manually managing lastIndex.

**What is the smallest example?** See Program 01, which demonstrates all matches.

**Which edge case should I study?** Program 07 demonstrates named capture. named capture.

**How can it be used in a workflow?** Program 10 demonstrates invoice IDs.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** no match. Expected output: "0".

**What does Program 05 demonstrate?** global required. Expected output: "TypeError".

**What does Program 06 demonstrate?** string pattern. Expected output: "2".

**What does Program 08 demonstrate?** original state. Expected output: "2 1".

**What does Program 09 demonstrate?** single-use iterator. Expected output: "2 0".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
