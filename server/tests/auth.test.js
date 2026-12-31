import { fakeRes } from "./helpers.js";
import { test } from "node:test";
import assert from "node:assert/strict";

const { googleAuth } = await import("../controllers/auth.controller.js");
const { getAuth } = await import("firebase-admin/auth");
const { default: User } = await import("../models/user.model.js");

const login = async (t, verify) => {
  t.mock.method(getAuth(), "verifyIdToken", verify);
  const res = fakeRes();
  await googleAuth({ body: { idToken: "token" } }, res);
  return res;
};

test("rejects a fake token", async (t) => {
  const res = await login(t, async () => { throw new Error("bad token"); });
  assert.equal(res.statusCode, 401);
  assert.equal(res.cookies.token, undefined);
});

test("rejects an unverified email", async (t) => {
  const res = await login(t, async () => ({ email: "a@b.com", email_verified: false }));
  assert.equal(res.statusCode, 401);
});

test("logs in a verified user with an httpOnly cookie", async (t) => {
  t.mock.method(User, "findOne", async () => ({ _id: "u1", toObject: () => ({ email: "a@b.com" }) }));
  const res = await login(t, async () => ({ email: "a@b.com", email_verified: true }));
  assert.equal(res.statusCode, 200);
  assert.equal(res.cookies.token.options.httpOnly, true);
});