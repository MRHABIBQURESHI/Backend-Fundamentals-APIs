const taskModel = require("../../Models/TaskModel");
const cloudinary = require('cloudinary')
const fs = require('fs')

const postTaskController = async (request, response) => {


  cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.CLOUD_API_KEY,
    api_secret: process.env.CLOUD_API_SECRET,
  });


  try {
    // Agar image upload na ho
    if (!request.file.path) {
      return response.status(400).json({
        success: false,
        message: "No file uploaded, please provide taskImage",
      });
    }

    // console.log("REQ FILE:", request.file.path);  
    // console.log("REQ BODY:", request.body);

    const fileUpload = await cloudinary.uploader.upload(request.file.path
        // {public_id:""}, function (error , result){
        //   console.log("Result Cloudinary", result)
        // }
    )
    console.log(fileUpload , "File")

    // New Task Create
    const newTask = new taskModel({
      taskName: request.body.taskName,
      taskQuestion: request.body.taskQuestion,
      taskDescription: request.body.taskDescription,
      taskDefficulty: request.body.taskDefficulty, // enum: easy, medium, hard, extreme
      taskStatus: request.body.taskStatus,         // enum: Complete, Pending
      taskImage: fileUpload.secure_url,                         // Cloudinary hosted URL
      public_id: fileUpload.public_id,                         // Cloudinary public_id
    });

    // Save in DB
    await newTask.save();

    response.status(201).json({
      success: true,
      message: "Task created successfully",
      data: newTask,
    });


    fs.unlink(request.file.path,
        (err => {
            if (err) console.log(err);
            else {
                console.log("\nDeleted file");
                  // Get the files in current directory
                 // after deletion
                // getFilesInDirectory();
            }
        }));


  } catch (error) {
    console.error("Error in postTaskController:", error);
    response.status(500).json({
      success: false,
      message: "Error while creating task",
      error: error.message,
    });
  }
};

module.exports = postTaskController;

