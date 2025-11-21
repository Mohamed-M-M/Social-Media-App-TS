import { type NextFunction, type Request, type Response } from "express";
import type { Login_DTO, OTP_DTO, Register_DTO, ResetPassword_DTO, SendOTP_DTO, VerifyAccount_DTO } from "./index.js";
import { UserRepository } from "../../Database/index.js";
import { Conflict, NotFound } from "../../Utilities/index.js";
import { AuthFactoryService } from "./index.js";
import { registerSchema } from "./index.js";
import { authProvider } from "../../Utilities/index.js";
import { sendMail } from "../../Utilities/index.js";
import { generate_otp } from "../../Utilities/index.js";
import { compare_password } from "../../Utilities/index.js";
import { generate_access_token } from "../../Utilities/index.js";



class AuthServices
{
    private userRepository = new UserRepository();
    private authFactory = new AuthFactoryService();
    constructor() {};

    register = async (req: Request, res: Response, next: NextFunction) =>
    {
        const user: Register_DTO = req.body;
        const validatedUser = registerSchema.safeParse(user);
        console.log(validatedUser.error?.message);
        if (validatedUser.success == false)
            throw new Conflict(validatedUser.error as unknown as string);

        const userExists = await this.userRepository.emailExists(user.email);
        
        if(userExists)
            throw new Conflict ("User Already Exists");
        

        const prepUser = this.authFactory.register_factory(user);
        console.log(prepUser);
        
        await this.userRepository.addUser(prepUser);

        return res.status(201).json({Message: "User Created successfully"});
    };

    verifyAccount = async (req: Request, res: Response, next: NextFunction) => {
        const verifyAccount_DTO: VerifyAccount_DTO = req.body;
        await authProvider.checkOTP(verifyAccount_DTO);
        await this.userRepository.verifyAccount(verifyAccount_DTO);
        return res.status(200).json({Message: "User Verified Successfully"});
    };

    resetPassword = async (req: Request, res: Response, next: NextFunction) => {
        const user: ResetPassword_DTO = req.body;
        
        await authProvider.checkOTP(user);
        this.userRepository.resetPassword(user);

        return res.status(200).json({Message: "Password Updated Successfully"});            
    };

    sendOtp = async (req: Request, res: Response, next: NextFunction) => {
        const user: SendOTP_DTO = req.body;

        const userexist = await this.userRepository.emailExists(user.email);

        if(!userexist)
            throw new NotFound ("Email Doesn't Exists");

        const { otp, otpexpiry } = generate_otp();
        userexist.otp = otp;
        userexist.otpExpiry = otpexpiry;

        console.log(userexist);
        
        await this.userRepository.addOtp(userexist as unknown as OTP_DTO);

        // await sendMail({to: userexist.email, subject: "Verify Account", text: `Your OTP is ${otp}`});

        return res.status(200).json({Message: "OTP was Sent Successfully"});   
    };

    login = async (req: Request, res: Response, next: NextFunction) => {
        const user: Login_DTO = req.body;

        const userExist = await this.userRepository.emailExists(user.email);

        if(!userExist)
            throw new NotFound ("Email Doesn't Exists");
        if(!(await compare_password(user.password, userExist.password!)))
            throw new Conflict ("Invalid Credentials");
        console.log(userExist);
        
        const access_token = generate_access_token({ id: userExist.id });
        await this.userRepository.updateUser(userExist, {lastActive: new Date()});

        return res.status(200).json({Message: "Login Successful", AccessToken: access_token, user: user})
    };

};



export default new AuthServices;