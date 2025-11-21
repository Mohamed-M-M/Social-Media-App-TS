import { z } from "zod";
import { ROLE, USER_AGENT } from "../../Utilities/index.js";
import type { Login_DTO, Register_DTO, ResetPassword_DTO, SendOTP_DTO, VerifyAccount_DTO } from "./index.js";

export const registerSchema = z.object<Register_DTO>({
    fullName: z.string().min(3).max(50) as unknown as string,
    email: z.email()as unknown as string,
    password: z.string().min(5).max(1000)as unknown as string,
    phoneNumber: z.string().optional()as unknown as string,
    dateOfBirth: z.preprocess((dob) => new Date(dob as string), z.date()) as unknown as Date
});

export const verifyAccountSchema = z.object<VerifyAccount_DTO>({
    email: z.email()as unknown as string,
    otp: z.string() as unknown as string
});

export const resetPasswordSchema = z.object<ResetPassword_DTO>({
    email: z.email()as unknown as string,
    password: z.string().min(5).max(1000)as unknown as string,
    otp: z.number() as unknown as number
});

export const sendOtpSchema = z.object<SendOTP_DTO>({
    email: z.email()as unknown as string,
});

export const loginSchema = z.object<Login_DTO>({
    email: z.email()as unknown as string,
    password: z.string().min(5).max(1000)as unknown as string,
});
