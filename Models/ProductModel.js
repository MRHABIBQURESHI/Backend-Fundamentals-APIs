const mongoose = require("mongoose");


const productSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true,
    },
    price: {
        type: Number
    },
    description: {
        type: String,
    },
    qulaity: {
        type: String,
        enum: ['high', 'medium', 'low', 'expensive']
    },
    productStatus: {
        type: String,
        enum: ['Pending', 'Successfully', 'Failed']
    },
    images: {
        type: Array
    },
    public_Id: {
        type: Array
    }


})

const productsModel = mongoose.model('products', productSchema)
module.exports = productsModel