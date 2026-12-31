import { fakeRes } from "./helpers.js";
import { test } from "node:test";
import assert from "node:assert/strict";
import crypto from "crypto";

const { createOrder, verifyPayment } = await import("../controllers/payment.controller.js");
const { default: razorpay } = await import("../services/razorpay.service.js");
const { default: Payment } = await import("../models/payment.model.js");
const { default: User } = await import("../models/user.model.js");

const sign = (order, payment) =>
  crypto.createHmac("sha256", process.env.RAZORPAY_KEY_SECRET).update(`${order}|${payment}`).digest("hex");

test("rejects an unknown plan", async () => {
  const res = fakeRes();
  await createOrder({ body: { planId: "free-money" }, userId: "u1" }, res);
  assert.equal(res.statusCode, 400);
});

test("server decides price and credits, not the browser", async (t) => {
  t.mock.method(razorpay.orders, "create", async (data) => ({ id: "order_1", ...data }));
  const saved = t.mock.method(Payment, "create", async () => ({}));
  const res = fakeRes();
  await createOrder({ body: { planId: "basic", amount: 1, credits: 99999 }, userId: "u1" }, res);
  assert.equal(res.body.amount, 10000);
  assert.equal(saved.mock.calls[0].arguments[0].credits, 300);
});

test("rejects a wrong payment signature", async (t) => {
  const update = t.mock.method(User, "findByIdAndUpdate", async () => ({}));
  const res = fakeRes();
  await verifyPayment({ body: { razorpay_order_id: "o", razorpay_payment_id: "p", razorpay_signature: "fake" } }, res);
  assert.equal(res.statusCode, 400);
  assert.equal(update.mock.callCount(), 0);
});

test("adds credits only once for the same payment", async (t) => {
  const payment = { userId: "u1", credits: 300, status: "created", async save() {} };
  t.mock.method(Payment, "findOne", async () => payment);
  const update = t.mock.method(User, "findByIdAndUpdate", async () => ({}));
  const req = { body: { razorpay_order_id: "o", razorpay_payment_id: "p", razorpay_signature: sign("o", "p") } };
  await verifyPayment(req, fakeRes());
  await verifyPayment(req, fakeRes());
  assert.equal(update.mock.callCount(), 1);
});