import type { ObjectId } from "mongoose";
import type { IAttachment, IReaction } from "../../../Utilities/index.js";


export class Post {
    content!: string;
    userId!: ObjectId;
    reaction?: IReaction[];
    attachment?: IAttachment[]; 
};