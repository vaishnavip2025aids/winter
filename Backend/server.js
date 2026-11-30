const express = require('express')
const connectDB = require('./config/db')
const helmet = require('helmet')
const app = express()
require('dotenv').config()

connectDB()
app.use(helmet())

app.use(express.json())
app.use('/tasks', require('./routes/taskRoutes'))

app.get('/api', (req, res) => {
    console.log(res.getHeaders());
    res.send("Get api working")
})
app.listen(3000, () => {
    console.log('server running on 3000');
})
