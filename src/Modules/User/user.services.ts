import type { NextFunction, Request, Response } from "express";
import type { UpdateEmail_DTO, UpdateInfo_DTO, UpdatePassword_DTO } from "./user.DTO.js";
import { BadRequest, compare_password, Conflict, sendMail } from "../../Utilities/index.js";
import { UserRepository } from "../../Database/index.js";


class UserServices
{
    private userRepository = new UserRepository();

    updatePassword = async (req: Request, res: Response, next: NextFunction) => {
        const updatePassword: UpdatePassword_DTO = req.body;

        if(updatePassword.password !== updatePassword.confirmPassword)
            throw new Conflict("Passwords don't Match");
        if(updatePassword.email != req.user!.email && !(compare_password(updatePassword.oldPassword, req.user!.password)))
            throw new Conflict ("Invalid Credentials");

        await this.userRepository.updateUser(req.user!, {password: updatePassword.password, lastActive: new Date()});

        return res.status(200).json({Message: "User Updated successfully", AccessToken: req.headers.access_token});
    };

    updateEmail = async (req: Request, res: Response, next: NextFunction) => {
        const updateEmail: UpdateEmail_DTO = req.body;

        if(updateEmail.oldEmail != req.user!.email)
            throw new Conflict ("Invalid Email");

        await this.userRepository.updateUser(req.user!, {email: updateEmail.newEmail, lastActive: new Date(), isVerified: true});

        return res.status(200).json({Message: "Email Verified and Updated successfully", AccessToken: req.headers.access_token});
    };

    updateInfo = async (req: Request, res: Response, next: NextFunction) => {
        const updateInfo: UpdateInfo_DTO = req.body;

        if(updateInfo.email != req.user!.email)
            throw new Conflict ("Invalid Email");

        const info = Object.entries(updateInfo);
        console.log(info);

        if(info.length < 2)
            throw new BadRequest("No Data to Update");

        for( let i = 0; i < info.length; i++)
        {
            if(info[i]![1] != undefined)
            {
                await this.userRepository.updateUser(req.user!, {[info[i]![0]]: info[i]![1], lastActive: new Date()});
            }
        };

        return res.status(200).json({Message: "User Updated successfully", AccessToken: req.headers.access_token});
    };

};

export default new UserServices;