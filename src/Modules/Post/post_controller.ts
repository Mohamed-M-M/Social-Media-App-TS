import { Router } from "express";
import post_services from "./post_services.js"
import { validate } from "../../Middleware/index.js";
import { addPostSchema, reactionSchema } from "./index.js";
import { authenticate } from "../../Middleware/index.js";
import commentRouter from "../Comment/comment_controller.js";

const router = Router();

router.use("/:postId/comment", authenticate, commentRouter)
router.post("/add-post", authenticate, validate(addPostSchema), post_services.createPost);
router.patch("/:id", authenticate, validate(reactionSchema), post_services.addReaction);
router.patch("/:id/update", authenticate, validate(addPostSchema), post_services.updatePost);
router.delete("/:id", authenticate, post_services.softDeletePost);
router.get("/:id", authenticate, post_services.getPost);

export default router;