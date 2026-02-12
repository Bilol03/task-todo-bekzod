const express = require('express')
const { GET, GET_BY_ID, POST, UPDATE, DELETE } = require('../controllers/task.controller')
const route = express.Router()

route.get('/tasks', GET)

route.get('/task/:id', GET_BY_ID)

route.post('/tasks', POST)

route.put('/task/:id', UPDATE)

route.delete('/task/:id', DELETE)

module.exports = route