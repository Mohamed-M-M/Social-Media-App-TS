import type { HydratedDocument } from "mongoose";
import type { IPost, IUser, IComment } from "../index.js";
import type { Reaction_DTO } from "../../Modules/index.js";
import type { REACTION } from "../index.js";
import type { PostRepository } from "../../Database/index.js";
import type { CommentRepository } from "../../Database/index.js";


export const reactionProvider = async (repository: PostRepository | CommentRepository, postOrComment: HydratedDocument<IPost> | HydratedDocument<IComment>, user: HydratedDocument<IUser>, reaction: REACTION) => {

    const postOrCommentId = postOrComment._id.toString();
    console.log(postOrCommentId);
    console.log(111, user);
    
    
    let oldReactionIndex = postOrComment.reactions!.findIndex((reaction) => {
        return reaction.userId.toString() === user._id.toString();
    });

    if(oldReactionIndex == -1)
    {
        await repository.addReaction(postOrCommentId, user, reaction);
    }   
    else if (postOrComment.reactions![oldReactionIndex]!.reaction == reaction)
    {
        await repository.removeReaction(postOrCommentId, user, reaction);
    }
    else
    {
        await repository.updateReaction(postOrCommentId, user, reaction);
    }
};