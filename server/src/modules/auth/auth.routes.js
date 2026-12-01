import { Router } from "express";
import { validate } from "../../middlewares/validate.middleware.js";
import { registerSchema, loginSchema } from "./auth.schema.js";
import { register, login } from "./auth.controller.js";

const authRouter = Router();

authRouter.post("/auth/register", validate({ body: registerSchema }), register);
authRouter.post("/auth/login", validate({ body: loginSchema }), login);

export default authRouter;
