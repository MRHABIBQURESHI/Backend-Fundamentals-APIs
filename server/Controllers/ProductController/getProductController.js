const productsModel = require("../../Models/ProductModel")

const getProductController = async (request, response) => {
    try {
        const getProduct = await productsModel.find()
        if (getProduct) {
            response.status(200).json({
                success: true,
                message: "Get All Products Successfully",
                data: { getProduct }
            })
        }
    } catch (error) {
        response.status(400).json({
            success: true,
            message: "Get All Products Failed",
            error: error
        })
    }

}
module.exports = getProductController