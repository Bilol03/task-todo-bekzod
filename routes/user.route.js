const express = require('express')
const {GET} = require('../controllers/user.controller')
const route = express.Router()

route.get('/users', GET)

module.exports = route