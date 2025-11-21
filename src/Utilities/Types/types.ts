import type { IError } from "../index.js";
import type { IUser } from "./index.js";


export type AppError = Error & IError;

export type UserDocument = IUser & Document;

export type FindOneWithID<T> = T & Document;