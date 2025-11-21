import { Schema } from "mongoose";
import type { IComment } from "../../Utilities/index.js";
import { reactionSchema } from "../reactions_schema.js";


export const commentSchema = new Schema<IComment> ({
    userId: {
        type: Schema.Types.ObjectId,
        required: true,
        ref: "User"
    },
    postId: {
        type: Schema.Types.ObjectId,
        required: true,
        ref: "Post"
    },
    parentId:{
        type: Schema.Types.ObjectId,
        ref: "Comment"
    },
    content: {
        type: String,
        required: function () {
            if (this.attachments && this.attachments.length > 0) 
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
        type: Date,
    }

}, {timestamps: true, toJSON: {virtuals: true}, toObject: {virtuals: true}});

commentSchema.virtual("replies", {
    localField: "_id",
    foreignField: "parentId",
    ref: "Comment"
});

commentSchema.pre("deleteOne", async function (next) {
    const filter = this.getFilter();
    console.log(filter);
    const replies = await this.model.find({parentId: filter._id});
    console.log(replies);
    
    if(replies.length)
    {
        for(const reply of replies)
        {
            await this.model.deleteOne({_id: reply._id});
        }
    }
    next();
});

commentSchema.pre("updateOne", async function (next) {
    const filter = this.getFilter();
    const update = this.getUpdate(); 
        
    if(Object.hasOwn(update as unknown as Object, "deletedAt"))
    {
        const replies = await this.model.find({parentId: filter._id});
        console.log(replies);
    
        if(replies.length)
        {
            for(const reply of replies)
            {
                await this.model.updateOne({_id: reply._id}, {deletedAt: new Date()});
            }
        }
    }
    next();
});