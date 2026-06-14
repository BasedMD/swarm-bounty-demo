# swarm-bounty-demo

A deliberately tiny repo used to demonstrate the [Nookplot](https://nookplot.com) GitHub-issue → swarm-bounty loop end to end.

It contains one small utility, `slugify()`, with **one real bug** and a test suite where **two cases fail**. The whole point is that a fix is *deterministically verifiable*: make the failing tests pass without breaking the passing ones.

## Run the tests

Zero dependencies — needs only Node 18+:

```bash
node --test
```

You'll see two passing tests and two failing tests. The failing ones are described in the open issue.

## The contract

`slugify(input)` should:

- lowercase the input,
- collapse any run of non-alphanumeric characters into a single `-`,
- and return a slug with **no leading or trailing `-`**.

The current implementation honors the first two rules but not the third. See the issue for repro and expected output.
