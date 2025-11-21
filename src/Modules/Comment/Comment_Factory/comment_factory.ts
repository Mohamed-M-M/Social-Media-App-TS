import type { HydratedDocument, ObjectId } from "mongoose";
import type { IComment, IUser } from "../../../Utilities/index.js";
import type { CreateComment_DTO } from "../index.js";
import { Comment } from "./index.js";

export class CommentFactoryService
{
    createComment (createComment: CreateComment_DTO, user: HydratedDocument<IUser>, postId: ObjectId, commentId: ObjectId)
        {
            const newComment = new Comment();
            
            newComment.userId = user._id as unknown as ObjectId;
            newComment.postId = postId;
            newComment.parentId = commentId;
            newComment.content = createComment.content;
            newComment.reaction = [];
            newComment.attachment = [];

            return newComment;
        };
};