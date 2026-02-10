const express = require('express')
const { GET, GET_BY_ID, POST, UPDATE, DELETE } = require('../controllers/user.controller')
const route = express.Router()

route.get('/users', GET)

route.get('/user:id', GET_BY_ID)

route.post('/users', POST)

route.put('/user:id', UPDATE)

route.delete('/user:id', DELETE)

module.exports = route