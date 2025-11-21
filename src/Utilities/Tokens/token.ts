import {config} from "dotenv";
config({path: "./Config/dev.env"});
import jwt from "jsonwebtoken";
import type { IPayload } from "../index.js";

const Tokenkey = process.env.TOKEN_KEY;

export function generate_access_token(payload: object)
{
    console.log(Tokenkey);
    
    const token = jwt.sign(payload, Tokenkey!, {expiresIn: "1d"});
    console.log(12);
    console.log(token);
    return token;
};

export function verify_token(token: string): IPayload
{
    return jwt.verify(token, Tokenkey!) as IPayload;
};