const express = require('express')
const dotenv = require('dotenv')
const routers = require('./Src/Routes/Routes')
const cors = require('cors')
const databaseConnection = require('./Src/Db/DbConfig')

dotenv.config()
const PORT = process.env.PORT_SECRET
const app = express();
app.use(cors())
app.use(express.json())
app.use('/' , routers)



// Database Connection Function
databaseConnection()

app.listen(PORT , () => {
    console.log(`Server is Running Successfully on URL -> : http://localhost:${PORT}✨`)
})

