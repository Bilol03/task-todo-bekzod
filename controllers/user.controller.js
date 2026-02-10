const { readFile, writeFile } = require('../utils/fileSystem')

const GET = async (req, res) => {
    let users = readFile('users.json', 'utf-8')
    users = users ? JSON.parse(users) : []
    res.json(users)
}
const GET_BY_ID = (req, res) => {
    const id = req.params.id
    let users = readFile('users.json', 'utf-8')
    users = users ? JSON.parse(users) : []
    const user = user.find((el) => el.id = id)
    if (!user) return res.json("user not faund")
    res.json({ user })
}
const POST = (req, res) => {
    const body = req.body
    if (!(body && body.name && body.age))
        return res.json({ message: 'Body, name or age required' })
    let users = readFile('users.json', 'utf-8')
    users = users ? JSON.parse(users) : []
    console.log(users)
    users.push({
        id: users[users.length - 1] ? users[users.length - 1].id + 1 : 1,
        name: body.name,
        age: body.age,
    })
    writeFile('users.json', JSON.stringify(users, null, 4))
    return res.json({
        message: 'Success',
        data: users,
    })
}
const UPDATE = (req, res) => {
    const id = req.params.id
    let users = readFile('users.json', 'utf-8')
    users = users ? JSON.parse(users) : []
    let user = user.find((el) => el.id = id)
    if (!user) return res.json("user not faund")
    user.name = body?.name ? body.name : user.name
    user.age = body?.age ? body.age : user.age
    writeFile('users.json', JSON.stringify(users, null, 4))
}
const DELETE = (req, res) => {
    const id = req.params.id
    let users = readFile('users.json', 'utf-8')
    users = users ? JSON.parse(users) : []
    let user = user.find((el) => el.id != id)
    if (!user) return res.json("user not faund")
    writeFile('users.json', JSON.stringify(users, null, 4))
}
module.exports = {
    GET, GET_BY_ID, POST, UPDATE, DELETE
}