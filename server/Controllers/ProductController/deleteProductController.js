


const productsModel = require("../../Models/ProductModel")
const cloudinary = require("cloudinary").v2

const deleteProductController = async (request, response) => {
  cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.CLOUD_API_KEY,
    api_secret: process.env.CLOUD_API_SECRET,
  });
  try {
    const id = request.params.id
    const deleteProduct = await productsModel.findByIdAndDelete({ _id: id })
    if (deleteProduct) {

      // Cloudinary se images delete
      if (deleteProduct.public_Id && deleteProduct.public_Id.length > 0) {
        for (const public_id of deleteProduct.public_Id) {
          const result = await cloudinary.uploader.destroy(public_id);
          console.log("Delete status for", public_id, "=>", result);
        }
      }


      console.log(deleteProduct)
      response.status(200).json({
        success: true,
        message: "Product Delete Successfully",
        data: `this product is deleted successfully ${id} & Public ID = ${deleteProduct.public_Id}`
      })
    }
  } catch (error) {
    response.status(400).json({
      success: false,
      message: "Failed to Product Delete"
      // data: `this product is deleted successfully ${id}`
    })
  }
}

module.exports = deleteProductController
//   try {
//     // Find user by ID
//     let user = await User.findById(req.params.id);

//     if (!user) {
//       return res.status(404).json({ message: "User not found" });
//     }
//     console.log("Cloudinary IDs to delete:", user.cloudinaryId);


//     // Delete all images from Cloudinary
//     for (const public_id of user.cloudinaryId) {
//       await cloudinary.uploader.destroy(public_id);
//     }

//     // Delete user from DB
//     await user.deleteOne();

//     res.json({ message: "User and images deleted successfully" });

//   } catch (error) {
//     console.log(error);
//     res.status(500).json({ message: "Server Error" });
//   }
// });