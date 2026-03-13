const authModel = require("../../Models/AuthModel")


const verifyOtpController = async (request , response) => {
    try {
        const {email , otp} = request.body
        const user = await authModel.findOne({email})
        if(!user) return response.status(400).json({success:false , message:"Invalid User Email"});

        if(otp !== user.otp) return response.status(400).json({success:false , message:"Invalid OTP"});
        console.log(user.otp , "OTTPP")

         response.status(200).json({
            success:true , 
            message:"OTP Verify Successfully",
        })
    } catch (error) {
        response.status(400).json({success:false , message:"Invalid User"});
    }
}
module.exports = verifyOtpController