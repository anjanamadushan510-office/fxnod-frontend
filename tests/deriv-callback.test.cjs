const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const ts = require("typescript");

const loaded = { exports: {} };
vm.runInNewContext(
  ts.transpileModule(fs.readFileSync("src/lib/derivCallback.ts", "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS },
  }).outputText,
  { exports: loaded.exports, module: loaded },
);
const failure = (query) => loaded.exports.derivCallbackFailure(new URLSearchParams(query), "S1");

test("a code for this attempt is not a failure", () => {
  assert.equal(failure("code=abc&state=S1"), null);
});

test("Deriv's refusal keeps its own code, with or without a state", () => {
  for (const query of ["error=access_denied&error_description=User+cancelled&state=S1", "error=access_denied&error_description=User+cancelled"]) {
    const result = failure(query);
    assert.equal(result.reason, "access_denied");
    assert.equal(result.description, "User cancelled");
    assert.match(result.title, /did not approve/);
  }
});

test("text from the address bar is neither shown nor sent as a reason", () => {
  const result = failure("error=Call+%2B1+555+now&error_description=" + "x".repeat(900));
  assert.equal(result.reason, "unrecognised_error");
  assert.equal(result.description.length, 300);
  assert.doesNotMatch(result.title + result.message, /555|xxx/);
});

test("no code and a stale state are told apart", () => {
  assert.equal(failure("state=S1").reason, "missing_code");
  assert.equal(failure("code=abc&state=OLD").reason, "state_mismatch");
  assert.equal(failure("code=abc").reason, "state_mismatch");
});
