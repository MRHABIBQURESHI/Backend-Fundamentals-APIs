const taskModel = require("../../Models/TaskModel");
const cloudinary = require("cloudinary").v2; // use .v2
const { extractPublicId } = require("cloudinary-build-url"); // if you want to extract public_id

cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.CLOUD_API_KEY,
  api_secret: process.env.CLOUD_API_SECRET,
});

const UpdateTaskController = async (request, response) => {
  try {
    const { id } = request.params;

    // Find the task
    const task = await taskModel.findById(id);
    if (!task) {
      return response.status(404).json({
        success: false,
        message: "Task not found!",
      });
    }

    // Update normal fields
    task.taskName = request.body.taskName || task.taskName;
    task.taskQuestion = request.body.taskQuestion || task.taskQuestion;
    task.taskDescription = request.body.taskDescription || task.taskDescription;
    task.taskDefficulty = request.body.taskDefficulty || task.taskDefficulty;
    task.taskStatus = request.body.taskStatus || task.taskStatus;

    // Handle image if new file provided
    if (request.file) {
      if (task.taskImage) {
        const public_id = extractPublicId(task.taskImage);
        await cloudinary.uploader.destroy(public_id);
      }

      const fileUpload = await cloudinary.uploader.upload(request.file.path, {
        folder: "tasks",
      });
      task.taskImage = fileUpload.secure_url;
    }

    // Save task
    await task.save();

    return response.status(200).json({
      success: true,
      message: "Task updated successfully",
      data: task,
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

module.exports = UpdateTaskController;
