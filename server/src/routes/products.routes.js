import { Router } from "express"
import {
    createProductValidator,
    unlistProductValidator,
    listProductValidator
} from "../validators/product.validator.js"

import {
    authMiddleware,
    authenticateSeller
} from "../middlewares/auth.middleware.js"

import {
    postCreateProductController,
    getListAllProducts,
    unlistProductController,
    listProductController,
    listAllProductsForSellerController
} from "../controllers/product.controller.js"

import multer from "multer"

const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        // fileSize: 1 * 1024 * 1024, //1MB
        files: 5
    },
    // fileFilter: [image/png, image/jpeg] etc... 
})

const router = Router()

router.post("/",
    authMiddleware,
    authenticateSeller,
    upload.array("images"),
    (req, res, next) => {
        req.body?.price && (req.body.price = JSON.parse(req.body.price))
        req.body?.sizes && (req.body.sizes = JSON.parse(req.body.sizes))
        next()
    },
    createProductValidator,
    postCreateProductController)

router.get("/", authMiddleware, getListAllProducts)

router.patch("/unlist/:id", authMiddleware, authenticateSeller, unlistProductValidator, unlistProductController)

router.patch("list/:id", authMiddleware, authenticateSeller, listProductValidator, listProductController)

router.get("/seller", authMiddleware, authenticateSeller, listAllProductsForSellerController)

export default router
