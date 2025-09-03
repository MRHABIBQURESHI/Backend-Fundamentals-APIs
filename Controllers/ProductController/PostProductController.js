const productsModel = require("../../Models/ProductModel");
const cloudinary = require("cloudinary").v2; // use v2

cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.CLOUD_API_KEY,
    api_secret: process.env.CLOUD_API_SECRET,
  });

const postProductController = async (request, response) => {
  try {
    // Multer should give an array of files: request.files
    if (!request.files || request.files.length === 0) {
      return response.status(400).json({
        success: false,
        message: "Image not uploaded",
      });
    }

    const multipleImages = [];

    // Upload each image to Cloudinary
    for (const file of request.files) {
      const fileUpload = await cloudinary.uploader.upload(file.path, {
        folder: "products",
      });

      multipleImages.push({
        url: fileUpload.secure_url,
        public_Id: fileUpload.public_id,
      });
    }

    // Save product in DB
    const product = new productsModel({
      name: request.body.name,
      price: request.body.price,
      description: request.body.description,
      qulaity: request.body.qulaity,
      productStatus: request.body.productStatus,
      images: multipleImages.map((img) => img.url),
      public_Id: multipleImages.map((img) => img.public_Id), 
    });

    await product.save();

    return response.status(201).json({
      success: true,
      message: "Product created successfully",
      data: product,
    });
  } catch (error) {
    console.error(error);
    return response.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

module.exports = postProductController;
