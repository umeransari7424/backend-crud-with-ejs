const mongoose = require('mongoose')

mongoose.connect('mongodb://localhost:27017/crudwithejs')
.then(() =>{
    console.log("database is connected.......")
}).catch(err => console.error(err))

const userSchema =new mongoose.Schema({
    name:String,
    email:String,
    imgUrl:String
})

module.exports = mongoose.model('user',userSchema)