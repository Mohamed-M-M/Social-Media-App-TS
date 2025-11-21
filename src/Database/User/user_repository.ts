import { Document, type Model, type MongooseUpdateQueryOptions, type UpdateQuery } from "mongoose";
import { AbstractRepository } from "../abstract_repository.js";
import { User } from "./user_model.js";
import type { UserDocument } from "../../Utilities/index.js";
import type { OTP_DTO, Register_DTO, ResetPassword_DTO, SendOTP_DTO, VerifyAccount_DTO } from "../../Modules/index.js";
import type { IUser } from "../../Utilities/index.js";

export class UserRepository extends AbstractRepository<IUser>
{
    constructor () {
        super(User);
    };

    async emailExists (email: string)
    {
        return await this.getOne({email: email});
    };

    async addUser (user: Register_DTO)
    {
        return await this.create(user);
    };

    async resetPassword (user: ResetPassword_DTO)
    {
        return await this.updateOne({email: user.email}, {password: user.password});
    };

    async verifyAccount (user: VerifyAccount_DTO)
    {
        return await this.updateOne({email: user.email}, {isVerified: true, $unset: {otp: "", otpExpiry: ""}});
    };

    async addOtp (user: OTP_DTO)
    {
        return await this.updateOne({email: user.email}, {otp: user.otp, otpExpiry: user.otpExpiry})
    }

    async updateUser (user: Partial<UserDocument>, update: UpdateQuery<UserDocument>, options?: MongooseUpdateQueryOptions<UserDocument>)
    {
        return await this.updateOne({email: user.email}, update, options);
    };
};
