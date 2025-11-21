import { z } from "zod";
import type { UpdatePassword_DTO } from "./user.DTO.js";

export const addPostSchema = z.object<UpdatePassword_DTO>({
    email: z.email()as unknown as string,
    oldPassword: z.string().min(5).max(1000) as unknown as string,
    password: z.string().min(5).max(1000) as unknown as string,
    confirmPassword: z.string().min(5).max(1000) as unknown as string
});