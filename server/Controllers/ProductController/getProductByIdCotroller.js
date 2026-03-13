const productsModel = require("../../Models/ProductModel")

const getProductByIdCotroller = async (request , response) => {
try {

    const id = request.params.id
    const getbyId = productsModel.findById({_id:id})
    if(getbyId) { return response.status(200).json({
        success:true,
        mesaage:"Get by ID Successfully Done",
        data:{getbyId}
    })
        
    }
} catch (error) {
    response.status(400).json({
        success:true,
        mesaage:"Get by ID Failed",
        // data:{getbyId}
    })
}
}
module.exports = getProductByIdCotroller