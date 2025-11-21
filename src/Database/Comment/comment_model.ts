import { model } from "mongoose";
import type { IComment} from "../../Utilities/index.js";
import { commentSchema } from "./comment_schema.js";

export const Comment = model<IComment>("Comment" ,commentSchema);