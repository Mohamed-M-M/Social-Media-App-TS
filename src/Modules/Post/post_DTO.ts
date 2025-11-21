import type { ObjectId } from "mongoose";
import type { REACTION } from "../../Utilities/index.js";
import type { IAttachment, IReaction } from "../../Utilities/index.js";

export interface CreatePost_DTO
{
    content: string;
    attachment?: IAttachment[];
};

export interface Reaction_DTO
{
    reaction: REACTION;
};

export interface UpdatePost_DTO
{
    content: string
};