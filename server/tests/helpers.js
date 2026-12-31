// Fake secrets for tests only. No real database, Razorpay or Firebase is called.
process.env.JWT_SECRET = "test-jwt-secret";
process.env.RAZORPAY_KEY_ID = "rzp_test_dummy";
process.env.RAZORPAY_KEY_SECRET = "test-razorpay-secret";

export const fakeRes = () => ({
  statusCode: 200,
  body: null,
  cookies: {},
  status(code) { this.statusCode = code; return this; },
  json(data) { this.body = data; return this; },
  cookie(name, value, options) { this.cookies[name] = { value, options }; return this; },
});