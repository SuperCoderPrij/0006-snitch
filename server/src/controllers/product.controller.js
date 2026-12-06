import productModel from "../models/product.model.js";
import { uploadFile } from "../services/storage.service.js"

export const postCreateProductController = async (req, res) => {
    console.log(req.body)
    console.log(req.files)

    const filesUrls = []

    for (let i = 0; i < req.files.length; i++) {
        let fileName = req.files[i].originalname
        let buffer = req.files[i].buffer

        let response = await uploadFile({ buffer, fileName })
        console.log(response)

        filesUrls.push(response.url)
    }

    console.log("URLs:", filesUrls)


    const productResponse = await productModel.create({
        title: req.body.title,
        description: req.body.description,
        images: filesUrls,
        price: req.body.price,
        sizes: req.body.sizes,
        seller: req.user.userId
    })

    res.status(200).json({
        message: "Product creation successful.",
        data: {
            products: productResponse
        }
    })
}

export const getListAllProducts = async (req, res) => {
    const products = await productModel.find({
        published: true
    })

    res.status(200).json({
        message: "All products fetched successfully!",
        data: {
            products
        }
    })
}

export const unlistProductController = async (req, res) => {
    const { id } = req.params

    const product = await productModel.findById(id)

    if (!product) {
        return res.status(404).json({
            message: "Product not found by ID!"
        })
    }

    await productModel.findByIdAndUpdate(id, {
        published: false
    })

    return res.status(200).json({
        message: "Product unpublished successfully"
    })
}

export const listProductController = async (req, res) => {
    const { id } = req.params

    const product = await productModel.findById(id)

    if (!product) {
        return res.status(404).json({
            message: "Product not found by ID!"
        })
    }

    await productModel.findByIdAndUpdate(id, {
        published: true
    })

    return res.status(200).json({
        message: "Product published successfully"
    })
}

export const listAllProductsForSellerController = async (req, res) => {
    const products = await productModel.find()

    res.status(200).json({
        message: "All products fetched successfully!",
        data: {
            products
        }
    })
}