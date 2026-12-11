/**
 * Purpose: Return a friendly greeting or farewell for a name — the dummy product module of the ABP team-collaboration demonstration.
 * Learning objectives: See the smallest possible product module a station can build, validate, review and publish, and how a
 *   second function is added beside the first without disturbing it.
 * Responsibilities: Format one greeting string and one farewell string; nothing else.
 * Key concepts: Two pure functions with no I/O, so their tests are deterministic. Both are named exports, so a caller imports
 *   exactly the one it needs and the module has no default export to disambiguate.
 * Algorithms: String interpolation — the same one-template-literal shape in both functions, so the pair stays easy to read.
 * Assumptions: The caller passes a string; this demo module does not validate or trim input.
 * Inputs and outputs: Each function takes a name string; greeting returns "Hello, <name>!" and farewell returns "Goodbye, <name>!".
 * Error handling: None needed; any value is interpolated as JavaScript converts it to a string, so no input is refused.
 * Complexity: O(n) in the length of the name, for each function.
 * Usage: `import { greeting, farewell } from "./greeting.mjs"` — then `greeting("team")` returns `"Hello, team!"` and
 *   `farewell("team")` returns `"Goodbye, team!"`.
 * Related files: ./test/greeting.test.mjs, ../../README.md.
 */

/**
 * Greet a person by name.
 *
 * @param {string} name who to greet
 * @returns {string} the greeting, "Hello, <name>!"
 */
export function greeting(name) {
  return `Hello, ${name}!`;
}

/**
 * Say goodbye to a person by name.
 *
 * This is the mirror image of `greeting`: same single parameter, same template-literal formatting and the same lack of
 * validation, so whatever you learn about one function's inputs holds for the other. Only the leading word differs, which is
 * why the two live in one module rather than two.
 *
 * Like `greeting`, it never inspects `name`. The parameter is documented as a string, but a non-string value is interpolated
 * exactly as JavaScript converts it for any template literal — `farewell(42)` returns `"Goodbye, 42!"` and
 * `farewell(undefined)` returns `"Goodbye, undefined!"` rather than throwing or substituting an empty string. An empty name is
 * a normal input too, not a mistake: `farewell("")` returns `"Goodbye, !"`, with nothing between the comma-space and the
 * exclamation mark. A caller that wants a different reading for a missing name must convert the value before the call.
 *
 * @param {string} name who to say goodbye to
 * @returns {string} the farewell, "Goodbye, <name>!"
 */
export function farewell(name) {
  // One template literal, matching `greeting` above: the name is interpolated between the fixed "Goodbye, " prefix and the
  // "!" suffix, so the result is a brand-new string and the function holds no state between calls.
  return `Goodbye, ${name}!`;
}
