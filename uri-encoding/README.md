# URI Encoding

Edition: **ES3**

## What is this feature?

Encode complete URIs or individual components and decode malformed input safely.

## Basic syntax

```js
console.log(encodeURIComponent("hello world"));
```

## How it works

- **space:** space.
- **reserved:** reserved.
- **whole URI:** whole URI.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-space.js](01-space.js) | Easy | space |
| 02 | [02-reserved.js](02-reserved.js) | Easy | reserved |
| 03 | [03-whole-uri.js](03-whole-uri.js) | Easy | whole URI |
| 04 | [04-decode-component.js](04-decode-component.js) | Medium | decode component |
| 05 | [05-decode-uri.js](05-decode-uri.js) | Medium | decode URI |
| 06 | [06-decode-difference.js](06-decode-difference.js) | Medium | decode difference |
| 07 | [07-unicode.js](07-unicode.js) | Hard | unicode |
| 08 | [08-malformed.js](08-malformed.js) | Hard | malformed |
| 09 | [09-plus-retained.js](09-plus-retained.js) | Hard | plus retained |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | query |

## Run a program

From the repository root:

```sh
node uri-encoding/01-space.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Encode complete URIs or individual components and decode malformed input safely.

**What is the smallest example?** See Program 01, which demonstrates space.

**Which edge case should I study?** Program 07 demonstrates unicode. unicode.

**How can it be used in a workflow?** Program 10 demonstrates query.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** decode component. Expected output: "hello world".

**What does Program 05 demonstrate?** decode URI. Expected output: "https://example.com/a b".

**What does Program 06 demonstrate?** decode difference. Expected output: "%3F ?".

**What does Program 08 demonstrate?** malformed. Expected output: "URIError".

**What does Program 09 demonstrate?** plus retained. Expected output: "a+b".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
