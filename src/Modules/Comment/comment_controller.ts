import { Router } from "express";
import commentServices from "./comment_services.js"
import { validate } from "../../Middleware/index.js";
import { addCommentSchema } from "./comment_validation.js";
import { authenticate } from "../../Middleware/index.js";
import { reactionSchema } from "../Post/post_validation.js";

const router = Router({ mergeParams: true });

router.post("{/:id}", validate(addCommentSchema), authenticate,commentServices.createComment);
router.patch("/:id", validate(reactionSchema), authenticate, commentServices.addReaction);
router.patch("/:id/update", validate(addCommentSchema), authenticate, commentServices.updateComment);
router.get("/:id", authenticate,commentServices.getComment);
router.delete("/:id", authenticate, commentServices.softDeleteComment)

export default router;