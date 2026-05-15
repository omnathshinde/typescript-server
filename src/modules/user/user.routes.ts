import { Router } from "express";

import * as user from "./user.controller.js";

const router = Router();

router.get("/", user.getAll);
router.post("/", user.create);

export default router;
