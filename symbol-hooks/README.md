# Well Known Symbol Hooks

Edition: **ES2015+**

## What is this feature?

Customize conversion, matching, iteration-related behavior, and object tags.

## Basic syntax

```js
const x = { [Symbol.toPrimitive](hint) { return hint === "number" ? 7 : "item"; } }; console.log(+x, String(x));
```

## How it works

- **toPrimitive:** toPrimitive.
- **hasInstance:** hasInstance.
- **toStringTag:** toStringTag.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-toprimitive.js](01-toprimitive.js) | Easy | toPrimitive |
| 02 | [02-hasinstance.js](02-hasinstance.js) | Easy | hasInstance |
| 03 | [03-tostringtag.js](03-tostringtag.js) | Easy | toStringTag |
| 04 | [04-concat-spreadable.js](04-concat-spreadable.js) | Medium | concat spreadable |
| 05 | [05-species.js](05-species.js) | Medium | species |
| 06 | [06-match.js](06-match.js) | Medium | match |
| 07 | [07-replace.js](07-replace.js) | Hard | replace |
| 08 | [08-search-split.js](08-search-split.js) | Hard | search split |
| 09 | [09-matchall.js](09-matchall.js) | Hard | matchAll |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | unscopables |

## Run a program

From the repository root:

```sh
node symbol-hooks/01-toprimitive.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Customize conversion, matching, iteration-related behavior, and object tags.

**What is the smallest example?** See Program 01, which demonstrates toPrimitive.

**Which edge case should I study?** Program 07 demonstrates replace. replace.

**How can it be used in a workflow?** Program 10 demonstrates unscopables.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** concat spreadable. Expected output: "A,B".

**What does Program 05 demonstrate?** species. Expected output: "false true".

**What does Program 06 demonstrate?** match. Expected output: "ABC".

**What does Program 08 demonstrate?** search split. Expected output: "2 abc,tail".

**What does Program 09 demonstrate?** matchAll. Expected output: "ABC".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
