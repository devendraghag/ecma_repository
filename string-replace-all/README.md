# String replaceAll

Edition: **ES2021**

## What is this feature?

Replace every occurrence using strings, global regexes, or callbacks.

## Basic syntax

```js
console.log("a-a-a".replaceAll("a","X"));
```

## How it works

- **string pattern:** string pattern.
- **no match:** no match.
- **case sensitive:** case sensitive.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-string-pattern.js](01-string-pattern.js) | Easy | string pattern |
| 02 | [02-no-match.js](02-no-match.js) | Easy | no match |
| 03 | [03-case-sensitive.js](03-case-sensitive.js) | Easy | case sensitive |
| 04 | [04-global-regex.js](04-global-regex.js) | Medium | global regex |
| 05 | [05-nonglobal-error.js](05-nonglobal-error.js) | Medium | nonglobal error |
| 06 | [06-callback.js](06-callback.js) | Medium | callback |
| 07 | [07-empty-pattern.js](07-empty-pattern.js) | Hard | empty pattern |
| 08 | [08-literal-dollar.js](08-literal-dollar.js) | Hard | literal dollar |
| 09 | [09-immutability.js](09-immutability.js) | Hard | immutability |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | redaction |

## Run a program

From the repository root:

```sh
node string-replace-all/01-string-pattern.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Replace every occurrence using strings, global regexes, or callbacks.

**What is the smallest example?** See Program 01, which demonstrates string pattern.

**Which edge case should I study?** Program 07 demonstrates empty pattern. empty pattern.

**How can it be used in a workflow?** Program 10 demonstrates redaction.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** global regex. Expected output: "a# b#".

**What does Program 05 demonstrate?** nonglobal error. Expected output: "TypeError".

**What does Program 06 demonstrate?** callback. Expected output: "a2 b4".

**What does Program 08 demonstrate?** literal dollar. Expected output: "$&".

**What does Program 09 demonstrate?** immutability. Expected output: "bb aa".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
