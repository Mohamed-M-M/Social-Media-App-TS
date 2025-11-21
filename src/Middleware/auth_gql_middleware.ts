import type { NextFunction, Request, Response } from "express";
import { verify_token, type IUser } from "../Utilities/index.js";
import { UserRepository } from "../Database/index.js";
import { BadRequest } from "../Utilities/index.js";
import type { HydratedDocument } from "mongoose";

export const authenticateGraphQL = async (context) => {
    
    const token = context.token;
    const tokenPayload = verify_token(token as string);
    
    const userRepository = new UserRepository();
    const user = await userRepository.findbyID(tokenPayload.id) as HydratedDocument<IUser>;
    if(!user)
        throw new BadRequest("Invalid token");
    if(!user.isVerified)
        throw new BadRequest("User is not Verified");
    // console.log(user);
    
    context.user = user;

};