const mongoose = require('mongoose');

const conn = async()=>{ await mongoose.connect('mongodb+srv://darelemary_db_user:KbVcMltAGvkA1Fg5@cluster0.fykw37r.mongodb.net/');}

const Userschema = new mongoose.Schema({
    fname:{
        required:true,
        type:String,
    },
    lname:{
        required:true,
        type:String,
    },
    phone:{
        type:String,
        required:true
    },
    city:{
        required:true,
        type:String
    }
    ,
    email:{
        required:true,
        type:String,
        unique:true
    },
    bdate:{
        required:true,
        type:Date,
    }
    ,
    password:{
        required:true,
        type:String
    },
    role:{
        type:String,
        required:true,
        default:'customer'
    }
})

const userModel = mongoose.model('mahartyuser',Userschema);

module.exports = {conn,userModel}