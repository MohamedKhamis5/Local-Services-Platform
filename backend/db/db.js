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


const servicesSchema = new mongoose.Schema({
    requesterId:{
        type:String,
        required:true
    },
    title:{
        type:String,
        required:true
    },
    category:{
        required:true,
        type:String,
        enum:['plumbing','electricity','cooling','carpentry','paint','devices']
    },
    desription:{
        type:String,
        required:true
    },
    image:{
        type:String,
        required:true
    },
    budget:{
        type:String,
        required:true
    },
    date:{
        type:Date,
        required:true
    },
    time:{
        type:String,
        required:true
    },
    location:{
        type:String,
        required:true
    },
    isPublished:{
        type:Boolean
    }
})

const serviceModel = mongoose.model('Mahartyservices',servicesSchema)
module.exports = {conn,userModel,serviceModel}