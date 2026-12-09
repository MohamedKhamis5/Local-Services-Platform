const express=  require('express');
const app = express();
const {conn,userModel,serviceModel} = require('./db/db');
const bcrypt = require('bcryptjs');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const cookieParser = require('cookie-parser');
const multer = require('multer');
const path = require('path')

app.use(express.urlencoded());
app.use(express.json());
app.use(cookieParser())
app.use(cors({
    origin:'http://localhost:5173',
    credentials:true
}))

const storage = multer.diskStorage({
    destination:(req,file,cb)=>{
        cb(null,'./uploads')
    },
    filename:(req,file,cb)=>{
        cb(null,file.originalname+Date.now())
    }
})

const upload = multer({
    storage:storage,
    limits:{fileSize:5*1024*1024}
})

app.post('/api/user/register',async(req,res)=>{
    const {fname,lname,phone,city,email,bdate,password,role} = req.body;
    console.log(fname,lname,phone,city,email,bdate,password,role)
    try{
        const user = await userModel.create({
            fname:fname,
            lname:lname,
            phone:phone,
            city:city,
            email:email,
            bdate:bdate,
            password:await bcrypt.hash(password,10),
            role:role
        })
        return res.status(201).json({
            message:'User Created !',
            user:user
        })
    }catch(err){
        if(err.code==11000){
            return res.status(401).json({
                message:'email used before'
            })
        }else{
            return res.status(500).json({
                message:err.message
            })
        }
    }  
})

app.post('/api/user/login',async(req,res)=>{
    const {email,password} = req.body;
    const user = await userModel.findOne({
        email:email
    });
    if(user){
        try{

            const isMatch = await bcrypt.compare(password,user.password);
            if(isMatch){
                const token = jwt.sign({id:user._id},'SECRET',{expiresIn:'1d'});
                res.cookie('token',token,{
                    httpOnly: true,
                    secure: false,
                    sameSite:'lax',
                    maxAge: 24 * 60 * 60 * 1000
                });
                res.status(200).json({
                    message:'Signed In Succefully cookie created',
                })
    
            }else{
                return res.status(401).json({
                    message:'Password not match please enter right password'
                })
            }
        }catch(err){
            return res.status(500).json({
                message:'internal server error'
            })
        }
    }else{
        return res.status(404).json({
            message:'email not found'
        })
    }
    
})

const authmiddleware = (req,res,next)=>{
    try{
        const token =req.cookies.token;
        if(!token){
            return res.status(401).json({
                message:'No Token You Are Not Authenticated'
            });
        }
        const decode = jwt.verify(token,'SECRET');
        req.user = decode
        next();
    }catch(err){
        return res.status(500).json({
            message:'internal server error'
        })
    }
}

app.get('/api/me',authmiddleware, async (req,res)=>{
    try{
        const id = req.user.id;
        const user = await userModel.findById(id);
        if(user){
            res.status(200).json({
                user:user,
                message:'User is authenticated',
                isAuth:true
            })
        }else{
            res.status(404).json({
                message:'user not found'
            })
        }
    }catch(err){
        return res.status(500).json({
            message:'internal server error'
        })
    }
})

app.get('/api/getusers',authmiddleware,async(req,res)=>{
    try{
        const users = await userModel.find();
        if(users){
            return res.status(200).json({
                users:users
            })
        }else{
            return res.status(404).json({
                message:'no users'
            })
        }
    }catch(err){
        return res.status(500).json({
            message:'problem in getting users'
        })
        }
})

app.get('/api/user/logout',async(req,res)=>{
    res.clearCookie('token',{
                    httpOnly: true,
                    secure: false,
                    sameSite:'lax',
                });
    return res.status(200).json({
        message:'Logged out successfully'
    })
    
})

//----HENA EL SERVICES--------------------------

app.post('/api/services/post',upload.single('image'),async(req,res)=>{
    const {requesterId,title,category,description,budget,date,time,location,isPublished} = req.body;
    const file = req.file.path;
    try{
        const service = await serviceModel.create({
            requesterId:requesterId,
            title:title,
            category:category,
            description:description,
            image:file,
            budget:budget,
            date:date,
            time:time,
            location:location,
            isPublished:isPublished
        })
        res.status(200).json({
            message:"Service Created Succefully",
            service:service
        })
    }catch(err){
        res.status(500).json({
            message:"Error"+err.message
        })
    }
})

app.get('/api/services/get',async(req,res)=>{
    try{
        const services = await serviceModel.find();
        res.status(200).json({
            services:services
        })
    }catch(err){
        res.status(500).json({
            message:'error'+err.message
        })
    }
})

app.get('/api/services/getbyuser/:id',async(req,res)=>{
    const id = req.params.id;
    try{
        
        const services = await serviceModel.find({
            requesterId:id,
        });
        if(services.services){
            res.status(200).json({
                message:'Success',
                services:services
            })
        }else{
            res.status(404).json({
                message:'no data found for this user'
            })
        }
    }catch(err){
        console.log(err)
    }
})


const run = async()=>{
    await conn();
    console.log('connected ya 3am elhag 3la localhost:3000');
    app.listen(3000);
}

run()