import express from "express"
import { googleAuth, logOut, checkEmail, signup, login } from "../controllers/auth.controller.js"
import { checkEmailRateLimit } from "../middlewares/rateLimiter.js"

const authRouter = express.Router()

authRouter.post("/google", googleAuth)
authRouter.post("/check-email", checkEmailRateLimit, checkEmail)
authRouter.post("/signup", signup)
authRouter.post("/login", login)
authRouter.get("/logout", logOut)

export default authRouter