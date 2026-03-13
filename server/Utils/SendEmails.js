const dotenv = require('dotenv')
const nodemailer = require('nodemailer')

dotenv.config()

const transporter = nodemailer.createTransport({
    service:"gmail",
    auth:{
        user:process.env.USER_EMAIL_SECRET,
        pass:process.env.USER_PASSSWORD_SECRET
    }
})

const sendEmail = async (to , otp) => {
    const mailOptions = {
        form:`'No Reply' noreply(habib-qureshi)@gmail.com`,
        to,
        subject:"OTP Code Here Verify Email Don`t Share with Anyone",
        text:`Your OTP is ${otp} It will be Expire in 2 Min`
    }
    await transporter.sendMail(mailOptions)
    
}


module.exports = sendEmail