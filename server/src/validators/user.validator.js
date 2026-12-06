import { body, validationResult } from "express-validator"

export const registerValidation = [
    body("email")
        .exists().withMessage("Email is required.").bail()
        .trim()
        .isEmail().withMessage("Invalid email address."),
    body("name")
        .exists().withMessage("Name is required.").bail()
        .trim()
        .isString().withMessage("Name must be a string.")
        .isLength({ min: 2, max: 50 }).withMessage("Name length must be 2 to 50 characters."),
    body("password")
        .exists().withMessage("Password is required.").bail()
        .isString().withMessage("Password must be a string.")
        .trim()
        .isLength({ min: 6 }).withMessage("Password length must be atleast 6 characters."),
    (req, res, next) => {
        const errors = validationResult(req)

        if (!errors.isEmpty()) {
            return res.status(401).json({
                message: "Invalid request.",
                error: errors.array()
            })
        }

        next()
    }
]

export const loginValidation = [
    body("email")
        .exists().withMessage("Email is required!").bail()
        .isString().withMessage("Email must be a string!").bail()
        .trim()
        .isEmail().withMessage("Enter a valid email address"),
    body("password")
        .exists().withMessage("Password is required!").bail()
        .isString().withMessage("Password must be a string value").bail()
        .trim()
        .isLength({ min: 6 }).withMessage("Password must be atleast 6 characters long"),
    (req, res, next) => {
        const errors = validationResult(req)

        if (!errors.isEmpty()) {
            return res.status(400).json({
                message: "Invalid data",
                errors: errors.array()
            })
        }

        next()
    }
]