import test from "node:test";
import assert from "node:assert/strict";
import { greet } from "../src/index.js";

test("greet returns greeting message", () => {
  assert.equal(greet("Prosite"), "Hello, Prosite!");
});
