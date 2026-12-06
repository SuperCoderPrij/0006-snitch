import { Router } from "express"
import {
    registerValidation,
    loginValidation
} from "../validators/user.validator.js"
import {
    postRegisterController,
    postLoginController,
    postRefreshController,
    getMeController
} from "../controllers/user.controller.js"
import { authMiddleware } from "../middlewares/auth.middleware.js"

const router = Router()

router.post("/register", registerValidation, postRegisterController)

router.post("/login", loginValidation, postLoginController)

router.post("/refresh", postRefreshController)

router.get("/me", authMiddleware, getMeController)

export default router

