# JSON Unicode Improvements

Edition: **ES2019**

## What is this feature?

Serialize lone surrogates safely and accept JSON-superset line separators in string source.

## Basic syntax

```js
console.log(JSON.stringify("\ud800"));
```

## How it works

- **lone high surrogate:** lone high surrogate.
- **lone low surrogate:** lone low surrogate.
- **valid pair:** valid pair.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-lone-high-surrogate.js](01-lone-high-surrogate.js) | Easy | lone high surrogate |
| 02 | [02-lone-low-surrogate.js](02-lone-low-surrogate.js) | Easy | lone low surrogate |
| 03 | [03-valid-pair.js](03-valid-pair.js) | Easy | valid pair |
| 04 | [04-roundtrip.js](04-roundtrip.js) | Medium | roundtrip |
| 05 | [05-ordinary-string.js](05-ordinary-string.js) | Medium | ordinary string |
| 06 | [06-line-separator-source.js](06-line-separator-source.js) | Medium | line separator source |
| 07 | [07-paragraph-separator-source.js](07-paragraph-separator-source.js) | Hard | paragraph separator source |
| 08 | [08-line-separator-json.js](08-line-separator-json.js) | Hard | line separator JSON |
| 09 | [09-surrogate-record.js](09-surrogate-record.js) | Hard | surrogate record |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | safe transport |

## Run a program

From the repository root:

```sh
node json-unicode-semantics/01-lone-high-surrogate.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Serialize lone surrogates safely and accept JSON-superset line separators in string source.

**What is the smallest example?** See Program 01, which demonstrates lone high surrogate.

**Which edge case should I study?** Program 07 demonstrates paragraph separator source. paragraph separator source.

**How can it be used in a workflow?** Program 10 demonstrates safe transport.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** roundtrip. Expected output: "true".

**What does Program 05 demonstrate?** ordinary string. Expected output: "\"A\"".

**What does Program 06 demonstrate?** line separator source. Expected output: "3".

**What does Program 08 demonstrate?** line separator JSON. Expected output: "8232".

**What does Program 09 demonstrate?** surrogate record. Expected output: "{\"value\":\"\\ud800\"}".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
