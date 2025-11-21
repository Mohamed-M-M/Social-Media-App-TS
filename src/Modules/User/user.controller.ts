import { Router } from "express";
import { authenticate } from "../../Middleware/index.js";
import userServices from "./user.services.js";
import auth_services from "../Auth/auth_services.js";


const router = Router();

router.patch("/update-password", authenticate, userServices.updatePassword);
router.patch("/update-email", authenticate, userServices.updateEmail);
router.patch("/update-info", authenticate, userServices.updateInfo);

export default router;