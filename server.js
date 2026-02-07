const express = require('express')
const userRoute = require("./user.route")
const app = express()

app.use(express.json())

app.use(userRoute)

app.listen(3000, () => console.log("this server is running on port 3000"))