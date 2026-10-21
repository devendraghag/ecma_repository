# JSON stringify Options

Edition: **ES5**

## What is this feature?

Customize serialization and handle unsupported values and cycles.

## Basic syntax

```js
console.log(JSON.stringify({ id: 1, secret: "x" }, (k, v) => k === "secret" ? undefined : v));
```

## How it works

- **replacer:** replacer.
- **whitelist:** whitelist.
- **indent:** indent.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-replacer.js](01-replacer.js) | Easy | replacer |
| 02 | [02-whitelist.js](02-whitelist.js) | Easy | whitelist |
| 03 | [03-indent.js](03-indent.js) | Easy | indent |
| 04 | [04-tojson.js](04-tojson.js) | Medium | toJSON |
| 05 | [05-undefined-object.js](05-undefined-object.js) | Medium | undefined object |
| 06 | [06-unsupported-array.js](06-unsupported-array.js) | Medium | unsupported array |
| 07 | [07-nonfinite.js](07-nonfinite.js) | Hard | nonfinite |
| 08 | [08-cycle.js](08-cycle.js) | Hard | cycle |
| 09 | [09-bigint.js](09-bigint.js) | Hard | bigint |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | ignored keys |

## Run a program

From the repository root:

```sh
node json-stringify-options/01-replacer.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Customize serialization and handle unsupported values and cycles.

**What is the smallest example?** See Program 01, which demonstrates replacer.

**Which edge case should I study?** Program 07 demonstrates nonfinite. nonfinite.

**How can it be used in a workflow?** Program 10 demonstrates ignored keys.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** toJSON. Expected output: "{\"id\":1}".

**What does Program 05 demonstrate?** undefined object. Expected output: "{\"b\":1}".

**What does Program 06 demonstrate?** unsupported array. Expected output: "[null,null,null]".

**What does Program 08 demonstrate?** cycle. Expected output: "TypeError".

**What does Program 09 demonstrate?** bigint. Expected output: "{\"id\":\"9007199254740993\"}".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
