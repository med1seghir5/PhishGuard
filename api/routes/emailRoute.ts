import { Router } from "express";
import { analyse } from "../controllers/emailController.js";
import { upload } from "../configs/multer.js";

const router = Router();

router.post(
  "/analyse",
  upload.single("emailFile"),
  analyse
);

export default router;