const bcrypt = require('bcrypt');
const authModel = require('../../Models/AuthModel');
const SignupController = async (request , response) => {
  try {
    const {username,email,age,phoneNumber,famliyMember,zipCode,city,profilePicture,password} = request.body;
    if(!username,!email,!age,!phoneNumber,!famliyMember,!zipCode,!city,!profilePicture,!password){response.status(400).json({
        success : false,
        message : 'All Feilds are Required'
    })}
    if(age < 19) return response.status(400).json({success : false,message : 'Age is minium 18 years old'})
    if(!phoneNumber.length == 11) return response.status(400).json({success : false,message : 'Phone Number must be have 11 integers'})
    // Password hashing
    const saltRounds = await bcrypt.genSalt(10)
    const hashPassword = await bcrypt.hash(password , saltRounds)
    const newUserPost = new authModel({username,email,age,phoneNumber,famliyMember,zipCode,city,profilePicture,password:hashPassword})
    const savedUser = await newUserPost.save();
    response.status(200).json({
        success : true,
        message : 'You got Signup Successfully',
        data:{
            username:savedUser.username,
            email:savedUser.email,
            age:savedUser.age,
            phoneNumber:savedUser.phoneNumber,
            famliyMember:savedUser.famliyMember,
            zipCode:savedUser.zipCode,
            city:savedUser.city,
            profilePicture:savedUser.profilePicture,
            password:savedUser.password
        }
    })

  } catch (error) {
    response.status(400).json({
        success:false,
        message:"Signup Failed",
        data:{
            error:error,
            }
    })
  }
}

module.exports = SignupController
