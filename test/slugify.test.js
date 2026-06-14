import { test } from "node:test";
import assert from "node:assert/strict";
import { slugify } from "../src/slugify.js";

test("basic words become a hyphenated slug", () => {
  assert.equal(slugify("Hello World"), "hello-world");
});

test("alphanumerics are preserved", () => {
  assert.equal(slugify("Base L2 chain"), "base-l2-chain");
});

test("trailing punctuation does not leak a hyphen", () => {
  assert.equal(slugify("Hello, World!"), "hello-world");
});

test("wrapping separators are trimmed off", () => {
  assert.equal(slugify("  --Draft Post--  "), "draft-post");
});
