const mongoose = require('mongoose')
const dotenv = require('dotenv')

dotenv.config()

const databaseConnection = () => {
    try {
        const connection = mongoose.connect(process.env.MONGOOSE_URI_SECRET);
        if(connection) return console.log('Database MongoDB is Connected Successfully🎉')
    } catch (error) {
        console.log('Failed to Connect Database Error = ' , error );
        process.exit(1);
    }
}

module.exports = databaseConnection;