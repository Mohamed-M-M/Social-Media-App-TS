
export interface Register_DTO 
{
    fullName: string
    email: string,
    password: string,
    phoneNumber?: string,
    dateOfBirth: Date,
};

export interface Login_DTO
{
    email: string,
    password: string,
};

export interface SendOTP_DTO
{
    email: string
};

export interface VerifyAccount_DTO
{
    email: string,
    otp: string
};

export interface ResetPassword_DTO
{
    email: string,
    password: string,
    otp: Number,
};

export interface OTP_DTO
{
    email: string,
    otp: Number,
    otpExpiry: Date
};