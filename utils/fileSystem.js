const fs = require('fs')
const path = require('path')

function readFile(filename){
    const filePath = path.join(process.cwd(), "databases", filename)
    let datas = fs.readFileSync(filePath, 'utf-8')
    datas = datas ? JSON.parse(datas) : []
    return datas

}
function writeFile(filename, data){
    const filePath = path.join(process.cwd(), "databases", filename)
    fs.writeFileSync(filePath, JSON.stringify(data, null, 4))
    return true
}


module.exports = {
    writeFile,
    readFile
}