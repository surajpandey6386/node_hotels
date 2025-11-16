const mongoose = require('mongoose');
const mongoURL = 'mongodb://localhost:27017/hotels';
mongoose.connect(mongoURL,{
    useNewUrlParser:true,
    useUnifiedTopology:true
});
const db = mongoose.connection;
db.on('connected',()=>{
    console.log("connected to data base");
});
db.on('error',()=>{
    console.error("error in data base connection");
});
db.on('disconnected',()=>{
    console.log("disconnected to data base");
});
module.exports = db;