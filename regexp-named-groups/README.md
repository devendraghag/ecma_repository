# RegExp Named Capture Groups

Edition: **ES2018**

## What is this feature?

Read named groups and use named backreferences or replacement tokens.

## Basic syntax

```js
console.log(/(?<id>\d+)/.exec("42").groups.id);
```

## How it works

- **named value:** named value.
- **multiple groups:** multiple groups.
- **backreference:** backreference.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-named-value.js](01-named-value.js) | Easy | named value |
| 02 | [02-multiple-groups.js](02-multiple-groups.js) | Easy | multiple groups |
| 03 | [03-backreference.js](03-backreference.js) | Easy | backreference |
| 04 | [04-different-repeated-word.js](04-different-repeated-word.js) | Medium | different repeated word |
| 05 | [05-replace-token.js](05-replace-token.js) | Medium | replace token |
| 06 | [06-optional-capture.js](06-optional-capture.js) | Medium | optional capture |
| 07 | [07-null-prototype-groups.js](07-null-prototype-groups.js) | Hard | null prototype groups |
| 08 | [08-numeric-access-still-works.js](08-numeric-access-still-works.js) | Hard | numeric access still works |
| 09 | [09-no-match.js](09-no-match.js) | Hard | no match |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | invoice parsing |

## Run a program

From the repository root:

```sh
node regexp-named-groups/01-named-value.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Read named groups and use named backreferences or replacement tokens.

**What is the smallest example?** See Program 01, which demonstrates named value.

**Which edge case should I study?** Program 07 demonstrates null prototype groups. null prototype groups.

**How can it be used in a workflow?** Program 10 demonstrates invoice parsing.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** different repeated word. Expected output: "false".

**What does Program 05 demonstrate?** replace token. Expected output: "Ghag, Asha".

**What does Program 06 demonstrate?** optional capture. Expected output: "undefined".

**What does Program 08 demonstrate?** numeric access still works. Expected output: "a a".

**What does Program 09 demonstrate?** no match. Expected output: "null".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
