import { body, validationResult } from "express-validator"

export const addToCartValidator = [
    body("productId")
        .exists().withMessage("Product ID is required").bail()
        .isString().withMessage("Product ID must be string.").bail()
        .isMongoId().withMessage("Product ID must be valid Mongo ID"),
    body("quantity")
        .exists().withMessage("Quantity is required.").bail()
        .isInt({ min: 1 }).withMessage("Only positive numbers greater than zero are allowed."),
    body("size")
        .exists().withMessage("Sizes are required.").bail()
        .isString().withMessage("Size must be string").bail()
        .isIn(["XS", "S", "M", "L", "XL", "XXL", "XXXL"]).withMessage("Size must be one of XS, S, M, L, XL, XXL, XXXL."),
    (req, res, next) => {
        const errors = validationResult(req)
        if (!errors.isEmpty()) {
            return res.status(400).json({
                message: "Cart validation failed",
                errors
            })
        }
        next()
    }
]