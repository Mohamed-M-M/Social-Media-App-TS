import { Schema } from "mongoose";
import type { IPost } from "../../Utilities/index.js";
import { reactionSchema } from "../reactions_schema.js";
import { Comment } from "../Comment/comment_model.js";


export const postSchema = new Schema<IPost> ({
    userId: {
        type: Schema.Types.ObjectId,
        required: true,
        ref: "User"
    },
    content: {
        type: String,
        required: function () {
            if (this.attachments?.length) 
                return false
            return true
        }
    },
    reactions: {
        type: [reactionSchema],
        default: []
    },
    attachments: [{
        type: {
            url: {
                type: String, 
                required: true
            },
            id: {
                type: String, 
                required: true
            }
        },
        default: [],
        required: function () {
            if (this.content) 
                return false
            return true
        }
    }],
    deletedAt: {
        type: Date
    }

}, {timestamps: true, toJSON: {virtuals: true}, toObject: {virtuals: true}});

postSchema.virtual("comments", {
    localField: "_id",
    foreignField: "postId",
    ref: "Comment"
});

postSchema.pre("deleteOne", async function (next) {
    const filter = this.getFilter();
    console.log(filter);
    // const commentModel = new Comment;
    
    await Comment.deleteMany({postId: filter._id});

    next();
});

postSchema.pre("updateOne", async function (next) {
    const filter = this.getFilter();
    const update = this.getUpdate(); 
    console.log("query:", filter, update);
    
    if(Object.hasOwn(update as unknown as Object, "deletedAt"))
        await Comment.updateMany({postId: filter._id}, {deletedAt: new Date()});

    next();
});