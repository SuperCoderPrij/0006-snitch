import { readMe } from "../utils/auth.utils.js"

export const authMiddleware = (req, res, next) => {
    const accessToken = req.headers.authorization?.split(" ")[1]

    if (!accessToken) {
        return res.status(400).json({
            message: "Access token not found in the request headers."
        })
    }

    try {
        const decoded = readMe(accessToken)
        req.user = decoded

        next()
    } catch (error) {
        res.status(401).json({
            message: "Invalid or expired access token"
        })
    }
}

export const authenticateSeller = (req, res, next) => {
    if (req.user.role !== "seller") {
        return res.status(403).json({
            message: "User not authorized to create products"
        })
    }
    next()
}
