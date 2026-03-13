const mongoose = require('mongoose')

const TaskSchema = new mongoose.Schema({    
    taskName:String,
    taskQuestion:String,
    taskDescription:String,
    // taskDefficulty:String,
    taskDefficulty: { type: String,
    enum: ["easy", "medium", "hard" , "extreme"],
    },
    taskStatus:{ type: String,
    enum: ["Complete" , "Pending"],
    },
    taskImage: { type: String, required: true },
    public_id: String
} , {timestamps:true})

const taskModel = mongoose.model('tasks' , TaskSchema)
module.exports = taskModel