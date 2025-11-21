import type { ObjectId } from "mongoose";
import type { IAttachment } from "../../Utilities/Types/index.js";

export interface CreateComment_DTO
{
    content: string;
    attachment?: IAttachment[];
};

export interface UpdateComment_DTO
{
    content: string
};