# Object groupBy

Edition: **ES2024**

## What is this feature?

Group iterable values into arrays indexed by coerced property keys.

## Basic syntax

```js
console.log(JSON.stringify(Object.groupBy([1,2,3],n=>n%2?"odd":"even")));
```

## How it works

- **parity:** parity.
- **strings:** strings.
- **empty:** empty.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.
- These programs feature-detect the native API. Unsupported runtimes print a SKIP message; no polyfill is silently substituted.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-parity.js](01-parity.js) | Easy | parity |
| 02 | [02-strings.js](02-strings.js) | Easy | strings |
| 03 | [03-empty.js](03-empty.js) | Easy | empty |
| 04 | [04-null-prototype.js](04-null-prototype.js) | Medium | null prototype |
| 05 | [05-identity-retained.js](05-identity-retained.js) | Medium | identity retained |
| 06 | [06-iterable.js](06-iterable.js) | Medium | iterable |
| 07 | [07-index-callback.js](07-index-callback.js) | Hard | index callback |
| 08 | [08-symbol-key.js](08-symbol-key.js) | Hard | symbol key |
| 09 | [09-prototype-like-key.js](09-prototype-like-key.js) | Hard | prototype-like key |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | order status |

## Run a program

From the repository root:

```sh
node object-group-by/01-parity.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Group iterable values into arrays indexed by coerced property keys.

**What is the smallest example?** See Program 01, which demonstrates parity.

**Which edge case should I study?** Program 07 demonstrates index callback. index callback.

**How can it be used in a workflow?** Program 10 demonstrates order status.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** null prototype. Expected output: "null".

**What does Program 05 demonstrate?** identity retained. Expected output: "true".

**What does Program 06 demonstrate?** iterable. Expected output: "{\"all\":[1,2]}".

**What does Program 08 demonstrate?** symbol key. Expected output: "2".

**What does Program 09 demonstrate?** prototype-like key. Expected output: "1".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
