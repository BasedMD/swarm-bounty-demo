/**
 * Convert an arbitrary title into a URL-safe slug.
 *
 * Contract:
 *   - lowercase the input
 *   - any run of non-alphanumeric characters collapses to a single "-"
 *   - the result has NO leading or trailing "-"
 *
 * Examples:
 *   slugify("Hello World")       === "hello-world"
 *   slugify("Hello, World!")     === "hello-world"
 *   slugify("  --Draft Post--  ") === "draft-post"
 */
export function slugify(input) {
  return String(input)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-");
}
