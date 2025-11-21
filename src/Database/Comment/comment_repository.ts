import { Document, type HydratedDocument, type Model } from "mongoose";
import { AbstractRepository } from "../abstract_repository.js";
import type { IComment, IUser, REACTION } from "../../Utilities/index.js";
import { Comment } from "./comment_model.js";

export class CommentRepository extends AbstractRepository<IComment>
{
    constructor () {
        super(Comment);
    };

    async createComment(comment: IComment)
        {
            return await this.create(comment);
        };
    
    async commentExists(id: string)
    {
        return await this.getOne({_id: id});
    };
    
    async addReaction(commentId: string ,user: HydratedDocument<IUser>, reaction: REACTION)
    {
        return await this.updateOne({ _id: commentId } , { $push: { reactions: { userId: user._id, reaction: reaction } } });
    };
    
    async updateReaction(commentId: string ,user: HydratedDocument<IUser>, reaction: REACTION)
    {
        return await this.updateOne({ _id: commentId, "reactions.userId": user._id } , { "reactions.$.reaction": reaction });
    };
    
    async removeReaction(commentId: string ,user: HydratedDocument<IUser>, reaction: REACTION)
    {
        return await this.updateOne({ _id: commentId, "reactions.userId": user._id , "reactions.reaction": reaction} , { $pull: {reactions: { userId: user._id, reaction } } });
    };

    async updateComment(commentId: string, user: HydratedDocument<IUser>, updatedContent: string)
    {
        return await this.updateOne({ _id: commentId, userId: user._id } , { content: updatedContent });
    };
    
    async deleteComment (commentId: string, user: HydratedDocument<IUser>)
    {
        return await this.deleteOne({_id: commentId, userId: user._id});
    };

}