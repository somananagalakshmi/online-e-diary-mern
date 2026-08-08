require('dotenv').config()
const { MongoClient,ObjectId} = require('mongodb')
const jwt = require('jsonwebtoken')

const cluster = new MongoClient(process.env.MONGO_URI)

const db = cluster.db('dairy')
const farmers = db.collection('formers')
const cattels = db.collection('cattels')

async function register(data) {
    await cluster.connect()
    let user = await farmers.findOne({email:data.email})
    if(user){
        return {message:"User alreay exists with this email"}
    }
    await farmers.insertOne(data)
    return { message: "Registered Successfully!" }

}

async function login(credentials){
    await cluster.connect()
    
    const user =  await farmers.findOne({email:credentials.email})
    if(!user){
        return {auth:false,message:"User not found in our records",token:null}
    }
    if(user.password != credentials.password){
        return {auth:false,message:"Wrong password",token:null}
    }
    var token = jwt.sign({user:{id:user._id}},process.env.JWT_SECRET,{expiresIn:"5h"})
    return {auth:true,message:"Verified credentials",token:token}

}

async function addCattel(details){
    await cluster.connect()
    await cattels.insertOne(details)
    return {message:"Cattle added successfully"}
}

async function updateAnalytic(details){
    await cluster.connect()
    let cattleId = String(details.cattleId)
    const obj = new ObjectId(cattleId)
    const date = details.date
    const milk = details.milk
    await cattels.updateOne({"_id":obj},{$push:{"dailyAnalytics":details.data}})
    await cattels.updateOne({"_id":obj},{$push:{"milkProduced":{[date] : milk}}})
    return {message:"Analytics updated"}
    
}

async function myCattles(farmerId){
    await cluster.connect()
    return await cattels.find({farmerId:farmerId}).toArray()
}



module.exports = {
    register,
    login,
    addCattel,
    updateAnalytic,
    myCattles
}