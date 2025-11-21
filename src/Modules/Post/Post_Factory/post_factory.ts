import type { HydratedDocument, ObjectId } from "mongoose";
import type { IUser } from "../../../Utilities/index.js";
import type { CreatePost_DTO } from "../index.js";
import { Post } from "./index.js";


export class PostFactoryService
{
    createPost (createPost: CreatePost_DTO, user: HydratedDocument<IUser>)
        {
            const newPost = new Post();
            
            newPost.userId = user._id as unknown as ObjectId;
            newPost.content = createPost.content;
            newPost.reaction = [];
            newPost.attachment = [];

            return newPost;
        };
};