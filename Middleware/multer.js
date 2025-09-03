const multer = require('multer')
const {v4:uuidv4} = require('uuid')
const path = require('path')


const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null,path.join('../backend/Src/Uploads'))
  },
  filename: function (req, file, cb) {
    // console.log(file, 'jbdiuvbivbksd')
    // const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
    const randomFileNameGenrator = uuidv4();
    cb(null, randomFileNameGenrator+""+file.originalname)
  }
})

const upload = multer({ storage: storage })
module.exports = upload