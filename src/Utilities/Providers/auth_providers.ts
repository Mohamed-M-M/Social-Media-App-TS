import type { ResetPassword_DTO, VerifyAccount_DTO } from "../../Modules/index.js";
import { UserRepository } from "../../Database/index.js";
import { Conflict, NotFound } from "../index.js";


export const authProvider = {
    async checkOTP (verifyUser_DTO: VerifyAccount_DTO | ResetPassword_DTO)
    {
        const userRepository = new UserRepository;
        const user = await userRepository.emailExists(verifyUser_DTO.email);
        if(!user)
            throw new NotFound("Email Doesn't Exists");
        
        if(user.otp != verifyUser_DTO.otp || user.otpExpiry! < new Date())
            throw new Conflict("Invalid OTP");
    }
};