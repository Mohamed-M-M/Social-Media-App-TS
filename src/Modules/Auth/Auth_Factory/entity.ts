import type { ROLE, USER_AGENT } from "../../../Utilities/index.js";

export class User
{
    fullName!: string;
    email!: string;
    password!: string;
    phoneNumber?: string;
    dateOfBirth!: Date;
    role!: ROLE;
    userAgent!: USER_AGENT;
    profilePic?: {secure_url: string, public_id: string};
    isVerified!: boolean;
    otp!: Number;
    otpExpiry!: Date;
    lastActive!: Date;
    logoutDate?: Date;
    deletedAt?: Date;
    refreshToken?: string;    
};