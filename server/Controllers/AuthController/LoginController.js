const authModel = require("../../Models/AuthModel")
const jsonWebToken = require("jsonwebtoken")
const bcrypt = require("bcrypt")

const loginController = async (request , response) => {
try {

    const {email , password} = request.body;
    let user = await authModel.findOne({email})
    if(!user) return response.status(400).json({success:false , message:"Invalid User Please Enter Correct Email & Password"})
    const accessToken = jsonWebToken.sign({id:user._id , email:user.email} , process.env.JSON_SECRET , {expiresIn : "24h"});
    const passMatch = await bcrypt.compare(password , user.password)
    if(!passMatch){
        response.status(400).json({success:false , message:"Invalid User Please Enter Correct Email & Password"})
    }

    response.status(200).json({success:true , message: "You Got Login Successfully" , data:{
        name:user.username,
        email:user.email,
        phoneNumber:user.phoneNumber,
        famliyMember:user.famliyMember,
        age:user.age,
        city:user.city,
        accesstoken:accessToken,
        profilePicture:user.profilePicture
        // password:request.body.password
    }})
    
} catch (error) {
     response.status(400).json({
            success:false,
            message:"Failed Login Incorrect user details",
            data:{
                error:error || "Failed to Fetch Data"
            }
        })
}
}
module.exports = loginController