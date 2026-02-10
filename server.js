const express = require('express')
const userRoute = require("./routes/user.route.js")
const taskRoute = require("./routes/task.route.js")
const app = express()

app.use(express.json())

app.use(taskRoute)

app.use(userRoute)

app.listen(3000, () => console.log("this server is running on port 3000"))