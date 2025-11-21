import { Schema } from "mongoose";
import type { IReaction } from "../Utilities/index.js";
import { REACTION } from "../Utilities/index.js";



export const reactionSchema = new Schema<IReaction> ({
    userId: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    reaction: {
        type: String,
        enum: REACTION,
        required: true
    }
});