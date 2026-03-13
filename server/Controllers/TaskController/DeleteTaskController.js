const taskModel = require("../../Models/TaskModel");
const cloudinary = require('cloudinary')




const DeleteTaskController = async  (request , response) => {

    cloudinary.config({
        cloud_name: process.env.CLOUD_NAME,
        api_key: process.env.CLOUD_API_KEY,
        api_secret: process.env.CLOUD_API_SECRET,
      });


 try {
        const id = request.params.id;
    const task = await taskModel.findByIdAndDelete({_id:id})
    if(task){
        
            await cloudinary.uploader.destroy(task.public_id);
            // console.log(task , "task")
        // console.log(task.public_id , "task")
        return response.status(200).json({
            success:true,
            message:"Task Delete Successfully",
            data:`Delete this Task ID-No: ${request.params.id}`
        })
        
    }
    } catch (error) {
        return response.status(500).json({
            success:false,
            message:"Server Error",
            error:error
        })
    }
}

module.exports = DeleteTaskController