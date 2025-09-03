const express = require('express');
const SignupController = require('../Controllers/AuthController/SignupController');
const loginController = require('../Controllers/AuthController/LoginController');
const forgotPasswordController = require('../Controllers/AuthController/ForgotPasswordController');
const verifyOtpController = require('../Controllers/AuthController/VerifyOtpController');
const resetPasswordController = require('../Controllers/AuthController/ResetPasswordController');
const FeildsValidation = require('../Middleware/FeildsValidation');
const postTaskController = require('../Controllers/TaskController/PostTaskController');
const upload = require('../Middleware/multer');
const GetAllTaskController = require('../Controllers/TaskController/GetAllTaskController');
const GetTasksByIdController = require('../Controllers/TaskController/GetTasksByIdController');
const DeleteTaskController = require('../Controllers/TaskController/DeleteTaskController');
const UpdateTaskController = require('../Controllers/TaskController/UpdateTaskController');
const postProductController = require('../Controllers/ProductController/PostProductController');
const getProductController = require('../Controllers/ProductController/getProductController');
const deleteProductController = require('../Controllers/ProductController/deleteProductController');
const UpdateProductController = require('../Controllers/ProductController/UpdateProductController');


const routers = express.Router();

// Auth Routes
routers.post(`/game/api/signup` ,FeildsValidation(['username','email','age','phoneNumber','famliyMember','zipCode','city','profilePicture','password']),SignupController)
routers.post(`/game/api/login` , FeildsValidation(['email','password']),loginController)
routers.post(`/game/api/forgot-password` ,FeildsValidation(['email']) ,forgotPasswordController)
routers.post(`/game/api/verify-otp` , FeildsValidation(['email' , 'otp']),verifyOtpController)
routers.put(`/game/api/reset-password` , FeildsValidation(['email','password','confrimPassword']) ,resetPasswordController)

// Products Routes
routers.post('/game/api/product' ,upload.array('images',10) ,postProductController)
routers.get('/game/api/product' , getProductController)
routers.delete('/game/api/product/:id' , deleteProductController)
routers.put('/game/api/product/:id', upload.array("images" ,10), UpdateProductController)






// Tasks Routes
routers.post("/game/api/task",upload.single("taskImage"), postTaskController);
routers.get("/game/api/task" , GetAllTaskController);
routers.get("/game/api/task/:id" , GetTasksByIdController);
routers.delete("/game/api/task/:id" , DeleteTaskController);
routers.put("/game/api/task/:id" ,upload.single("taskImage"), UpdateTaskController);


module.exports = routers

// FeildsValidation([ "taskName","taskQuestion","taskDescription","taskDefficulty",
//   "taskStatus", 
//   "taskImage"]),