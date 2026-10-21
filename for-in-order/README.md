# for in Enumeration Order

Edition: **ES2020**

## What is this feature?

Demonstrate own integer-key ordering, insertion order, prototype traversal, and symbol exclusion.

## Basic syntax

```js
const x = { 10:"a", 2:"b", 1:"c" }; const out=[]; for(const k in x) out.push(k); console.log(out.join(","));
```

## How it works

- **integer keys:** integer keys.
- **string insertion:** string insertion.
- **mixed:** mixed.

## Important rules

- Examples use ordinary objects without mutation during enumeration. Proxy traps, exotic objects, and concurrent property changes have additional rules.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-integer-keys.js](01-integer-keys.js) | Easy | integer keys |
| 02 | [02-string-insertion.js](02-string-insertion.js) | Easy | string insertion |
| 03 | [03-mixed.js](03-mixed.js) | Easy | mixed |
| 04 | [04-prototype-after-own.js](04-prototype-after-own.js) | Medium | prototype after own |
| 05 | [05-shadow-duplicate.js](05-shadow-duplicate.js) | Medium | shadow duplicate |
| 06 | [06-symbols-excluded.js](06-symbols-excluded.js) | Medium | symbols excluded |
| 07 | [07-nonenumerable-shadows.js](07-nonenumerable-shadows.js) | Hard | nonenumerable shadows |
| 08 | [08-delete-reinsert.js](08-delete-reinsert.js) | Hard | delete reinsert |
| 09 | [09-numeric-looking-strings.js](09-numeric-looking-strings.js) | Hard | numeric-looking strings |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | own-only output |

## Run a program

From the repository root:

```sh
node for-in-order/01-integer-keys.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Demonstrate own integer-key ordering, insertion order, prototype traversal, and symbol exclusion.

**What is the smallest example?** See Program 01, which demonstrates integer keys.

**Which edge case should I study?** Program 07 demonstrates nonenumerable shadows. nonenumerable shadows.

**How can it be used in a workflow?** Program 10 demonstrates own-only output.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** prototype after own. Expected output: "own,parent".

**What does Program 05 demonstrate?** shadow duplicate. Expected output: "a".

**What does Program 06 demonstrate?** symbols excluded. Expected output: "a".

**What does Program 08 demonstrate?** delete reinsert. Expected output: "b,a".

**What does Program 09 demonstrate?** numeric-looking strings. Expected output: "1,01".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
