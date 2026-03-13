const taskModel = require("../../Models/TaskModel")


const GetTasksByIdController = async (request , response) => {
try {
    const id = request.params.id
    const tasks = await taskModel.findOne({_id:id})
    if(tasks){return response.status(200).json({
        success:true,
        message:"Fetch Data by Id Successfully",
        data:tasks
    })}
} catch (error) {
    response.status(400).json({
            success:false,
            message:"Failed to Fetched Task",
            error:error.message,
            error:error
        })
}
}
module.exports = GetTasksByIdController