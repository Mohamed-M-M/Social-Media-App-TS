import { z } from "zod";
import type {  CreatePost_DTO, Reaction_DTO } from "./index.js";
import { REACTION } from "../../Utilities/index.js";
import type { IReaction } from "../../Utilities/index.js";
import type { ObjectId } from "mongoose";

export const addPostSchema = z.object<CreatePost_DTO>({

    content: z.string().min(3).max(1000) as unknown as string,

});

export const reactionSchema = z.object<Reaction_DTO>({
  reaction: z.enum(REACTION) as unknown as REACTION,
});