

const FeildsValidation = (allowedFeild = []) => {
    return (request , response , next) => {
        const extraFeilds = Object.keys(request.body).filter((key) => !allowedFeild.includes(key));
        if(extraFeilds.length > 0) return response.status(400).json({
            success:false,
            message:`${extraFeilds.join(', ')} Does not Exist Unexected Feild!!`
        })
        next()
    }
}
module.exports = FeildsValidation