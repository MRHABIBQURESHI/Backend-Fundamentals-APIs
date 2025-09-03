const productsModel = require("../../Models/ProductModel");
const cloudinary = require("cloudinary").v2;

cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.CLOUD_API_KEY,
  api_secret: process.env.CLOUD_API_SECRET,
});

const UpdateProductController = async (request, response) => {
  try {
    const id = request.params.id;

    // product fetch
    const product = await productsModel.findById(id);
    if (!product) {
      return response.status(404).json({ success: false, message: "Product not found" });
    }

    let multipleImages = product.images; // default old images
    let publicIds = product.public_Id; // default old public IDs

    // agar new images aayi hain
    if (request.files && request.files.length > 0) {
      // purani images Cloudinary se delete
      if (product.public_Id && product.public_Id.length > 0) {
        for (const public_id of product.public_Id) {
          await cloudinary.uploader.destroy(public_id);
        }
      }

      // new images upload
      multipleImages = [];
      publicIds = [];
      for (const file of request.files) {
        const fileUpload = await cloudinary.uploader.upload(file.path, {
          folder: "products",
        });
        multipleImages.push(fileUpload.secure_url);
        publicIds.push(fileUpload.public_id);
      }
    }

    // update product
    product.name = request.body.name || product.name;
    product.price = request.body.price || product.price;
    product.description = request.body.description || product.description;
    product.qulaity = request.body.qulaity || product.qulaity;
    product.productStatus = request.body.productStatus || product.productStatus;
    product.images = multipleImages;
    product.public_Id = publicIds;

    await product.save();

    return response.status(200).json({
      success: true,
      message: "Product updated successfully",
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

module.exports = UpdateProductController;
