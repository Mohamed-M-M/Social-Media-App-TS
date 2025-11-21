import { z } from "zod";
import type {  CreateComment_DTO } from "./index.js";


export const addCommentSchema = z.object<CreateComment_DTO>({

    content: z.string().min(3).max(1000) as unknown as string,

});