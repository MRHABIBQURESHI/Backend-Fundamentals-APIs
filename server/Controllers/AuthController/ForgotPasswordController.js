const authModel = require("../../Models/AuthModel");
const sendEmail = require("../../Utils/SendEmails");

const forgotPasswordController = async (request , response) => {
    try {
        const {email} = request.body;
        const user = await authModel.findOne({email});
        if(!user) return response.status(400).json({success:false , message:"Invalid User Email"});

        // Generate OTP
        const otp = Math.floor(100000 + Math.random() * 900000)
        const otpExpirey = new Date(Date.now() + 2 * 60 * 1000);

        user.otp = otp
        user.otpExpirey = otpExpirey
        await user.save();

        await sendEmail(email , otp) 
        console.log(`OTP Genreate Successfully -> ${otp}`)
        if(!otp) return response.status(400).json({success:false , message:"OTP Not Found"});
        response.status(200).json({
            success:true , 
            message:"OTP Sent Successfully",
        })
    } catch (error) {
        response.status(400).json({
            success:false, 
            message:"OTP Sent Failed"
                    })
    }
}

module.exports = forgotPasswordController