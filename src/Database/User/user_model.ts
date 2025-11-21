import { model } from "mongoose";
import { userSchema } from "./user_schema.js";
import type { UserDocument } from "../../Utilities/index.js";
import type { IUser } from "../../Utilities/index.js";


export const User = model<IUser>("User", userSchema);