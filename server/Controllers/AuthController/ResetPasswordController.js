const bcrypt = require('bcrypt');
const authModel = require('../../Models/AuthModel');
const resetPasswordController = async (request , response) => {
try {
    const {email , password , confrimPassword} = request.body
    if(password.length <= 7) return response.status(400).json({success:false , message:"Password must be have 8 characters"});
    if(password !== confrimPassword) return response.status(400).json({success:false , message:"Password do not match"});
    
    const saltRounds = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password , saltRounds)
    const hashedConfrimPassword = await bcrypt.hash(confrimPassword , saltRounds)
    await authModel.findOneAndUpdate({email} , {password:hashedPassword , confrimPassword:hashedConfrimPassword})
    response.status(200).json({
            success:true , 
            message:"Password Changed Successfully",
            data:{
                email:email,
                password:hashedPassword , 
                confrimPassword:hashedConfrimPassword
            }
        })


} catch (error) {
    response.status(500).json({
            success:false, 
            message:"Internal Server Error"
           
        })
}
}
module.exports = resetPasswordController