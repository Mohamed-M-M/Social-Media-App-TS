import type { ObjectId } from "mongoose"
import type { REACTION, ROLE, USER_AGENT } from "../index.js"
import type { JwtPayload } from "jsonwebtoken"

export interface IUser 
{
    _id: ObjectId,
    firstName: string,
    lastName: string,
    email: string,
    password: string,
    phoneNumber?: string,
    dateOfBirth: Date,
    role: ROLE,
    userAgent: USER_AGENT,
    profilePic?: {secure_url: string, public_id: string},
    isVerified: boolean,
    otp?: Number,
    otpExpiry?: Date,
    lastActive?: Date,
    logoutDate?: Date,
    deletedAt?: Date,
    refreshToken?: string,
};

export interface IAttachment{
    url: string,
    id: string
};

export interface IReaction{
    userId: ObjectId,
    reaction: REACTION
};

export interface IPost {
    userId: ObjectId,
    content: string,
    reactions?: IReaction[],
    attachments?: IAttachment[],
    deletedAt?: Date,
};

export interface IComment {
    userId: ObjectId,
    postId: ObjectId,
    parentId?: ObjectId,
    content: string,
    reactions?: IReaction[],
    attachments?: IAttachment[],
    deletedAt?: Date,
};

export interface IPayload extends JwtPayload
{
    _id: string;
};

// declare global {
//     namespace express {
//         interface Request {
//             user: IUser
//     }
// }
// }

declare module "express" {
    interface Request {
        user?: IUser
    }
};