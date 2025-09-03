const mongoose = require('mongoose')

const authSchema = new mongoose.Schema({

username : String,
email : String,
age : Number,
phoneNumber : String,
famliyMember : Number,
zipCode : String,
city : String,
profilePicture:String,
password : String,
confrimPassword:String,
otp : String,
otpExpirey : String,

} , {timestamps:true})

const authModel = mongoose.model('auths' , authSchema)
module.exports = authModel