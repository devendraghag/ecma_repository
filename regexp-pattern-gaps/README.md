# Regular Expression Pattern Edge Cases

Edition: **ES3+**

## What is this feature?

Use ordinary RegExp matching examples for negative lookahead, lazy quantifiers, backreferences, and the standard match/search methods.

## Basic syntax

```js
console.log(["cat", "car", "dog"].filter(word => /ca(?!r)/.test(word)).join(","));
```

## How it works

- **negative lookahead:** negative lookahead.
- **lazy quantifier:** lazy quantifier.
- **numeric backreference:** numeric backreference.

## Important rules

- Run each example independently; its expected output is included in the file.
- These examples cover explicit demonstration gaps; they are not a conformance suite for every specification algorithm.
- Feature-detected examples can print a SKIP message on runtimes that do not implement the API.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-negative-lookahead.js](01-negative-lookahead.js) | Easy | negative lookahead |
| 02 | [02-lazy-quantifier.js](02-lazy-quantifier.js) | Easy | lazy quantifier |
| 03 | [03-numeric-backreference.js](03-numeric-backreference.js) | Easy | numeric backreference |
| 04 | [04-ordinary-match.js](04-ordinary-match.js) | Medium | ordinary match |
| 05 | [05-ordinary-search.js](05-ordinary-search.js) | Medium | ordinary search |
| 06 | [06-global-match-state.js](06-global-match-state.js) | Medium | global match state |
| 07 | [07-capture-groups.js](07-capture-groups.js) | Hard | capture groups |
| 08 | [08-alternation-and-grouping.js](08-alternation-and-grouping.js) | Hard | alternation and grouping |
| 09 | [09-escaped-punctuation.js](09-escaped-punctuation.js) | Hard | escaped punctuation |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | validation workflow |

## Run a program

From the repository root:

```sh
node regexp-pattern-gaps/01-negative-lookahead.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Specification

[ECMA-262](https://tc39.es/ecma262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript follows ECMAScript runtime semantics.
