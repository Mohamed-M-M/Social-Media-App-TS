import { hash } from "../../../Utilities/index.js";
import { generate_otp } from "../../../Utilities/index.js";
import { ROLE, USER_AGENT } from "../../../Utilities/index.js";
import type { Register_DTO } from "../index.js";
import { User } from "./index.js";

export class AuthFactoryService
{
    register_factory (registerDTO: Register_DTO)
    {
        const user = new User;
        user.fullName = registerDTO.fullName;
        user.email = registerDTO.email;
        user.password = hash(registerDTO.password);
        user.phoneNumber = registerDTO.phoneNumber!;
        user.dateOfBirth = registerDTO.dateOfBirth;
        user.otp = generate_otp().otp;
        user.otpExpiry = generate_otp().otpexpiry;
        user.isVerified = false;
        user.lastActive = new Date();
        user.userAgent = USER_AGENT.local;
        user.role = ROLE.user;
        return user;
    };
};