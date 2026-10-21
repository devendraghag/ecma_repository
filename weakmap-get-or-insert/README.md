# WeakMap getOrInsert

Edition: **ES2026**

## What is this feature?

Get an existing value or insert a default, optionally computed lazily.

## Basic syntax

```js
const key={}, other={}; const m=new WeakMap(); console.log(m.getOrInsert(key,7),m.get(key));
```

## How it works

- **insert default:** insert default.
- **retain existing:** retain existing.
- **undefined is existing:** undefined is existing.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.
- These programs feature-detect the native API. Unsupported runtimes print a SKIP message; no polyfill is silently substituted.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-insert-default.js](01-insert-default.js) | Easy | insert default |
| 02 | [02-retain-existing.js](02-retain-existing.js) | Easy | retain existing |
| 03 | [03-undefined-is-existing.js](03-undefined-is-existing.js) | Easy | undefined is existing |
| 04 | [04-computed-default.js](04-computed-default.js) | Medium | computed default |
| 05 | [05-lazy-callback.js](05-lazy-callback.js) | Medium | lazy callback |
| 06 | [06-key-argument.js](06-key-argument.js) | Medium | key argument |
| 07 | [07-separate-keys.js](07-separate-keys.js) | Hard | separate keys |
| 08 | [08-callback-throw.js](08-callback-throw.js) | Hard | callback throw |
| 09 | [09-invalid-callback.js](09-invalid-callback.js) | Hard | invalid callback |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | group accumulation |

## Run a program

From the repository root:

```sh
node weakmap-get-or-insert/01-insert-default.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Get an existing value or insert a default, optionally computed lazily.

**What is the smallest example?** See Program 01, which demonstrates insert default.

**Which edge case should I study?** Program 07 demonstrates separate keys. separate keys.

**How can it be used in a workflow?** Program 10 demonstrates group accumulation.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** computed default. Expected output: "9".

**What does Program 05 demonstrate?** lazy callback. Expected output: "1 0".

**What does Program 06 demonstrate?** key argument. Expected output: "true".

**What does Program 08 demonstrate?** callback throw. Expected output: "bad false".

**What does Program 09 demonstrate?** invalid callback. Expected output: "TypeError".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
