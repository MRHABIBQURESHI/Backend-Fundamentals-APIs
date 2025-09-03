const taskModel = require("../../Models/TaskModel")


const GetAllTaskController = async (request , response) => {
    try {
        const tasks = await taskModel.find();
        if(tasks){return response.status(200).json({
            success:true,
            message:"All Tasks Fetched Successfully",
            data:{tasks}
        })}
    } catch (error) {
        response.status(400).json({
            success:false,
            message:"Failed to Fetched Tasks",
            error:error.message,
            error:error
        })
    }
}

module.exports = GetAllTaskController;