const { readFile, writeFile } = require('../utils/fileSystem')

const GET = async (req, res) => {
    let tasks = readFile('tasks.json', 'utf-8')
    tasks = tasks ? JSON.parse(tasks) : []
    res.json(tasks)
}
const GET_BY_ID = (req, res) => {
    const id = req.params.id
    let tasks = readFile('tasks.json', 'utf-8')
    tasks = tasks ? JSON.parse(tasks) : []
    const task = task.find((el) => el.id = id)
    if (!task) return res.json("task not faund")
    res.json({ task })
}
const POST = (req, res) => {
    const body = req.body
    if (!(body && body.title))
        return res.json({ message: 'Body, title required' })
    let tasks = readFile('tasks.json', 'utf-8')
    tasks = tasks ? JSON.parse(tasks) : []
    console.log(tasks)
    tasks.push({
        id: tasks[tasks.length - 1] ? tasks[tasks.length - 1].id + 1 : 1,
        title: body.title,
        malumot: body.malumot,
    })
    writeFile('tasks.json', JSON.stringify(tasks, null, 4))
    return res.json({
        message: 'Success',
        data: tasks,
    })
}
const UPDATE = (req, res) => {
    const id = req.params.id
    let tasks = readFile('tasks.json', 'utf-8')
    tasks = tasks ? JSON.parse(tasks) : []
    let task = task.find((el) => el.id = id)
    if (!task) return res.json("task not faund")
    task.title = body?.title ? body.title : task.title
    task.malumot = body?.malumot ? body.malumot : task.malumot
    writeFile('tasks.json', JSON.stringify(tasks, null, 4))
}
const DELETE = (req, res) => {
    const id = req.params.id
    let tasks = readFile('tasks.json', 'utf-8')
    tasks = tasks ? JSON.parse(tasks) : []
    let task = task.find((el) => el.id != id)
    if (!task) return res.json("task not faund")
    writeFile('tasks.json', JSON.stringify(tasks, null, 4))
}
module.exports = {
    GET, GET_BY_ID, POST, UPDATE, DELETE
}