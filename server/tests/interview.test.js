import { fakeRes } from "./helpers.js";
import { test } from "node:test";
import assert from "node:assert/strict";

const { submitAnswer, finishInterview } = await import("../controllers/interview.controller.js");
const { default: Interview } = await import("../models/interview.model.js");

// The interview belongs to "owner"
const mockDatabase = (t) =>
  t.mock.method(Interview, "findOne", async ({ userId }) => (userId === "owner" ? { questions: [] } : null));

for (const [name, handler] of [["submit an answer to", submitAnswer], ["finish", finishInterview]]) {
  test(`another user cannot ${name} my interview`, async (t) => {
    mockDatabase(t);
    const res = fakeRes();
    await handler({ body: { interviewId: "i1", questionIndex: 0, answer: "hi" }, userId: "stranger" }, res);
    assert.equal(res.statusCode, 404);
  });
}