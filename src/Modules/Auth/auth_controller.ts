import { Router } from "express";
import auth_services from "./auth_services.js";
import { validate } from "../../Middleware/index.js";
import { loginSchema, registerSchema, resetPasswordSchema, sendOtpSchema, verifyAccountSchema } from "./index.js";
const router = Router();

router.post("/register", validate(registerSchema), auth_services.register);
router.patch("/verify-account", validate(verifyAccountSchema), auth_services.verifyAccount);
router.patch("/reset-password", validate(resetPasswordSchema), auth_services.resetPassword);
router.patch("/send-OTP", validate(sendOtpSchema), auth_services.sendOtp);
router.post("/login", validate(loginSchema), auth_services.login);

export default router;