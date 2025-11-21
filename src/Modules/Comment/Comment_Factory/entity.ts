import type { ObjectId } from "mongoose";
import type { IAttachment, IReaction } from "../../../Utilities/index.js";


export class Comment {
    content!: string;
    userId!: ObjectId;
    postId!: ObjectId;
    parentId?: ObjectId;
    reaction?: IReaction[];
    attachment?: IAttachment[]; 
};