import { Router } from "express"
import { addToCartValidator } from "../validators/cart.validator.js"
import { authMiddleware } from "../middlewares/auth.middleware.js"
import { addToCart, getCart } from "../controllers/cart.controller.js"

const router = Router()

router.post("/", authMiddleware, addToCartValidator, addToCart)

router.get("/", authMiddleware, getCart)

export default router
