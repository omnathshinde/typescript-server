import { Router } from "express";

import validate from "#src/base/middlewares/validationHandler.js";

import * as user from "./user.controller.js";
import * as validation from "./user.validation.js";

const router = Router();

router.get("/", user.getAll);
router.post("/", validate(validation.create), user.create);
router.get("/:id", validate(validation.userId), user.getOne);
router.delete("/:id", validate(validation.userId), user.destroy);
router.patch("/restore/:id", validate(validation.userId), user.restore);

export default router;
