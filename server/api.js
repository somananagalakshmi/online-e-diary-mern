const express = require('express')
const cors = require('cors')
const db = require('./db.js')
const middle = require('./middleware/middle.js')

const app = express()
app.use(cors())
app.use(express.json())


app.post('/register',async(req,res)=>{
    try{
        var {name,email,password,address } = req.body;
        let ack = await db.register({name:name,email:email,password:password,address:address})

        return res.status(200).json(ack)
    }
    catch(err){
    console.log("REGISTER ERROR:", err)
    return res.status(500).json({ message: "Internal server error" })
    }
})


app.post('/login',async(req,res)=>{
    try{
        var {email,password} = req.body
        let ack = await db.login({email:email,password:password})
        return res.status(200).json(ack)
    }
    catch(err){
        return res.status(500).json({ message: "Internal server error" })
    }
})

app.post('/addcattle',middle,async(req,res)=>{
    try{
        var {cattleName,health,milkProduced,breed } = req.body
        const date = new Date()
        var d = date.toISOString().split('T')[0]
        let ack = await db.addCattel({farmerId:req.user.id,cattleName:cattleName,health:health,milkProduced:[{[d]:milkProduced}],breed:breed,dailyAnalytics:[]})
        return res.status(200).json(ack)
    }
    catch(err){
        return res.status(500).json({ message: "Internal server error" })
    }
})

app.post('/updateAnalytics',middle,async(req,res)=>{
    try{
        var{data,cattleId,milk,date} = req.body
        let ack = await db.updateAnalytic({cattleId:cattleId,data:data,milk:parseInt(milk),date:date})
        return res.status(200).json(ack)
    }
    catch(err){
        return res.status(500).json({message:"Internal server error"})
    }
})

app.post('/getMyCattles',middle,async(req,res)=>{
    try{
        return res.status(200).json(await db.myCattles(req.user.id))
    }
    catch(err){
        return res.status(500).json({message:"Internal server error"})
    }
})


const PORT = process.env.PORT || 5000

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`)
})