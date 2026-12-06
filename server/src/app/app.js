import express from "express"
import cookieParser from "cookie-parser"
import authRouter from "../routes/user.route.js"
import productRoutes from "../routes/products.routes.js"
import cartRoutes from "../routes/carts.route.js"

const app = express()

app.use(express.json())

app.use(cookieParser())

app.use("/api/auth", authRouter)

app.use("/api/products", productRoutes)

app.use("/api/cart", cartRoutes)

export default app
