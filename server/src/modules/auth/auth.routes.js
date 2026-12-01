import { Router } from "express";
import { validate } from "../../middlewares/validate.middleware.js";
import { registerSchema } from "./auth.schema.js";
import { register } from "./auth.controller.js";

const authRouter = Router();

authRouter.post("/auth/register", validate({body:registerSchema}), register);

export default authRouter;
