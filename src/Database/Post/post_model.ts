import { model } from "mongoose";
import { postSchema } from "./post_schema.js";
import type { IPost } from "../../Utilities/index.js";

export const Post = model<IPost>("Post",postSchema);