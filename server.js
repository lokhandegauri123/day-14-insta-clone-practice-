const app = require("./srv/app")
const connectDB = require("./srv/config/database")

connectDB()
app.listen(3000 , ()=>{
    console.log("server is running on port 3000")
})