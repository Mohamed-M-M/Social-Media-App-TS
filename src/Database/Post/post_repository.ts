import { Document, type HydratedDocument, type Model } from "mongoose";
import { AbstractRepository } from "../abstract_repository.js";
import type { IPost, IReaction, IUser } from "../../Utilities/index.js";
import { Post } from "./post_model.js";
import type { REACTION } from "../../Utilities/index.js";

export class PostRepository extends AbstractRepository<IPost>
{
    constructor () {
        super(Post);
    };

    async createPost(post: IPost)
    {
        return await this.create(post);
    };

    async postExists(id: string) 
    {
        return await this.getOne({_id: id});
    };

    async updatePost(postId: string, user: HydratedDocument<IUser>, updatedContent: string)
    {
        return await this.updateOne({ _id: postId, userId: user._id } , { content: updatedContent });
    };

    async addReaction(postId: string ,user: HydratedDocument<IUser>, reaction: REACTION)
    {
        return await this.updateOne({ _id: postId } , { $push: { reactions: { userId: user._id, reaction: reaction } } });
    };

    async updateReaction(postId: string ,user: HydratedDocument<IUser>, reaction: REACTION)
    {
        return await this.updateOne({ _id: postId, "reactions.userId": user._id } , { "reactions.$.reaction": reaction });
    };

    async removeReaction(postId: string ,user: HydratedDocument<IUser>, reaction: REACTION)
    {
        return await this.updateOne({ _id: postId, "reactions.userId": user._id , "reactions.reaction": reaction} , { $pull: {reactions: { userId: user._id, reaction } } });
    };

    async deletePost (postId: string, user: HydratedDocument<IUser>)
    {
        return await this.deleteOne({_id: postId, userId: user._id});
    };
}