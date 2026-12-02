import { Router } from "express";
import { validate } from "../../middlewares/validate.middleware.js";
import { registerSchema, loginSchema } from "./auth.schema.js";
import { register, login, logout, getMe } from "./auth.controller.js";
import { requireAuth } from "../../middlewares/require-auth.middleware.js";

const authRouter = Router();

authRouter.post("/auth/register", validate({ body: registerSchema }), register);
authRouter.post("/auth/login", validate({ body: loginSchema }), login);
authRouter.post("/auth/logout", logout);
authRouter.get("/auth/me", requireAuth, getMe);

export default authRouter;
